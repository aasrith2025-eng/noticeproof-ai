
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function main() {
    console.log("Starting NoticeProof AI engine...");

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL;

    if (!apiKey || !model) {
        console.error("Missing API key or model configuration.");
        process.exitCode = 1;
        return;
    }

    const ai = new GoogleGenAI({ apiKey });

    try {
        const response = await ai.models.generateContent({
            model,
            contents:
                "Reply only with: NoticeProof AI engine is ready.",
        });

        console.log("Gemini API connected successfully!");
        console.log("Model:", model);
        console.log("Response:", response.text);
    } catch (error: any) {
        console.error("Gemini API connection failed.");
        console.error("Error status:", error?.status ?? "Unknown");
        process.exitCode = 1;
    }
}

main();
