
import { readFileSync } from "node:fs";
import { analyzeNotice } from "./geminiService";

async function main() {
    try {
        console.log("Analyzing scholarship PDF...");
        console.log("Please wait...\n");

        const buffer = readFileSync(
            "./test-files/test-scholarship.pdf"
        );

        const result = await analyzeNotice("", {
            buffer,
            mimeType: "application/pdf"
        });

        console.log("PDF analysis successful!");
        console.log(JSON.stringify(result, null, 2));

    } catch (error: any) {
        console.error("PDF analysis failed.");
        console.error(
            "Status:",
            error?.status ?? "Local file or validation error"
        );
        process.exitCode = 1;
    }
}

main();
