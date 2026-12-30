import authRouter from "./authService";
import fs from "node:fs";
import path from "node:path";
import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";

import type {
    Request,
    Response,
    NextFunction
} from "express";

import { analyzeNotice } from "./geminiService";
import { assessRisk } from "./riskEngine";
import { getErrorStatus } from "./retry";

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.disable("x-powered-by");

// Allow local frontend development and any configured hosted origins.
const additionalOrigins = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (
            !origin ||
            /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
            additionalOrigins.includes(origin)
        ) {
            callback(null, true);
            return;
        }
        callback(null, false);
    }
}));

app.use(express.json({
    limit: "512kb"
}));

app.use("/api/auth", authRouter);

const supportedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf"
];

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 1,
        fields: 5,
        fieldSize: 256 * 1024
    }
});

function validFileSignature(
    buffer: Buffer,
    mimeType: string
): boolean {

    if (mimeType === "application/pdf") {
        return buffer.subarray(0, 5)
            .toString() === "%PDF-";
    }

    if (mimeType === "image/png") {
        return buffer.subarray(0, 8)
            .toString("hex") === "89504e470d0a1a0a";
    }

    if (mimeType === "image/jpeg") {
        return buffer.subarray(0, 3)
            .toString("hex") === "ffd8ff";
    }

    if (mimeType === "image/webp") {
        return (
            buffer.subarray(0, 4).toString() === "RIFF" &&
            buffer.subarray(8, 12).toString() === "WEBP"
        );
    }

    return false;
}

// Home endpoint

// Trusted verification resources endpoint

app.get("/api/resources", (_req, res) => {
    try {
        const filePath = path.resolve(
            process.cwd(),
            "../data/trustedResources.json"
        );

        const resources = JSON.parse(
            fs.readFileSync(filePath, "utf-8")
        );

        return res.json({
            success: true,
            ...resources
        });

    } catch {
        return res.status(500).json({
            success: false,
            error: "Unable to load trusted resources."
        });
    }
});

// Student verification checklist endpoint

app.get("/api/checklist", (_req, res) => {
    try {
        const filePath = path.resolve(
            process.cwd(),
            "../data/verificationChecklist.json"
        );

        const checklist = JSON.parse(
            fs.readFileSync(filePath, "utf-8")
        );

        return res.json({
            success: true,
            ...checklist
        });

    } catch {
        return res.status(500).json({
            success: false,
            error: "Unable to load verification checklist."
        });
    }
});

// Health endpoint

app.get("/api/health", (_req, res) => {
    res.json({
        success: true,
        status: "ONLINE",
        service: "NoticeProof AI Backend",
        api_key_configured: Boolean(
            process.env.GEMINI_API_KEY
        ),
        supported_inputs: [
            "text",
            "image",
            "pdf"
        ]
    });
});

// Main analysis endpoint

app.post(
    "/api/analyze",
    upload.single("file"),
    async (req: Request, res: Response) => {

        try {
            const rawText = req.body?.text;

            if (
                rawText !== undefined &&
                typeof rawText !== "string"
            ) {
                return res.status(400).json({
                    success: false,
                    error: "Text must be a string."
                });
            }

            const text = (rawText || "").trim();
            const file = req.file;

            // Reject empty submissions.

            if (!text && !file) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Please provide text, a screenshot or a PDF."
                });
            }

            // Limit the submitted text length.

            if (text.length > 50000) {
                return res.status(400).json({
                    success: false,
                    error: "Text exceeds the 50,000 character limit."
                });
            }

            // Validate uploaded file type.

            if (file) {
                if (
                    !supportedTypes.includes(file.mimetype) ||
                    !validFileSignature(
                        file.buffer,
                        file.mimetype
                    )
                ) {
                    return res.status(415).json({
                        success: false,
                        error:
                            "Invalid or unsupported file. Upload PNG, JPEG, WebP or PDF."
                    });
                }
            }

            console.log("New analysis requested.");

            const startTime = Date.now();

            // Gemini information extraction.

            const analysis = await analyzeNotice(
                text,
                file
                    ? {
                        buffer: file.buffer,
                        mimeType: file.mimetype
                    }
                    : undefined
            );

            // Custom research-based risk assessment.

            const risk = assessRisk(analysis);

            const processingTime =
                Date.now() - startTime;

            console.log("Analysis completed.");
            console.log("Risk score:", risk.risk_score);
            console.log("Risk level:", risk.risk_level);

            const inputType = file
                ? file.mimetype === "application/pdf"
                    ? "pdf"
                    : "image"
                : "text";

            // Send the results to the frontend.

            return res.status(200).json({
                success: true,
                input_type: inputType,
                processing_time_ms: processingTime,
                analysis,
                risk,
                timestamp: new Date().toISOString()
            });

        } catch (error) {
            const status = getErrorStatus(error);

            console.error(
                "Analysis failed. Error status:",
                status
            );

            if (status === 429) {
                return res.status(429).json({
                    success: false,
                    error:
                        "AI service rate limit reached. Please try again later."
                });
            }

            if ([401, 403, 404].includes(status)) {
                return res.status(503).json({
                    success: false,
                    error:
                        "The AI service configuration is currently unavailable."
                });
            }

            if ([500, 502, 503, 504].includes(status)) {
                return res.status(503).json({
                    success: false,
                    error:
                        "The AI service is temporarily unavailable. Please try again."
                });
            }

            return res.status(500).json({
                success: false,
                error:
                    "Unable to complete the analysis. Please try again."
            });
        }
    }
);

// Handle invalid uploads and request errors.

app.use((
    error: any,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {

    if (error instanceof multer.MulterError) {

        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                success: false,
                error: "File exceeds the 10 MB limit."
            });
        }

        return res.status(400).json({
            success: false,
            error: "Invalid file upload."
        });
    }

    if (error.status === 413) {
        return res.status(413).json({
            success: false,
            error: "Request is too large."
        });
    }

    if (error.status === 400) {
        return res.status(400).json({
            success: false,
            error: "Invalid request format."
        });
    }

    return res.status(500).json({
        success: false,
        error: "Unexpected server error."
    });
});

// Unknown routes.

app.use((_req, res) => {
    res.status(404).json({
        success: false,
        error: "Endpoint not found."
    });
});

// Start the local server.

app.listen(PORT, "0.0.0.0", () => {
    console.log("");
    console.log("==================================");
    console.log("NOTICEPROOF AI BACKEND");
    console.log("==================================");
    console.log("Status: ONLINE");
    console.log(`Server: http://127.0.0.1:${PORT}`);
    console.log(`Health: http://127.0.0.1:${PORT}/api/health`);
    console.log(`Analysis: http://127.0.0.1:${PORT}/api/analyze`);
    console.log("==================================");
});