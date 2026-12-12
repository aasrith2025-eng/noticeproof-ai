
import { readFileSync } from "node:fs";
import { analyzeNotice } from "./geminiService";

async function main() {

    const testFiles = [
        {
            name: "Screenshot",
            path: "./test-files/test-internship.png",
            mimeType: "image/png"
        },
        {
            name: "PDF",
            path: "./test-files/test-scholarship.pdf",
            mimeType: "application/pdf"
        }
    ];

    for (const file of testFiles) {
        try {
            console.log("\n========================");
            console.log(`Analyzing ${file.name}...`);
            console.log("========================");

            const buffer = readFileSync(file.path);

            const result = await analyzeNotice("", {
                buffer,
                mimeType: file.mimeType
            });

            console.log(`${file.name} analysis successful!`);
            console.log(JSON.stringify(result, null, 2));

        } catch (error: any) {
            console.error(`${file.name} analysis failed.`);
            console.error(
                "Status:",
                error?.status ?? "Local file or validation error"
            );
            process.exitCode = 1;
        }
    }
}

main();
