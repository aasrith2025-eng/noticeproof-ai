
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function main() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        console.log("API key missing.");
        return;
    }

    const ai = new GoogleGenAI({ apiKey });

    try {
        const models = await ai.models.list();

        console.log("Available Gemini models:\n");

        for await (const model of models) {
            console.log(
                model.name,
                model.supportedActions ?? []
            );
        }
    } catch (error: any) {
        console.log("Unable to list models.");
        console.log("Error status:", error?.status ?? "Unknown");
    }
}

main();
