import { assessRisk } from "./riskEngine";
import { analyzeNotice } from "./geminiService";

async function main() {
    console.log("Starting NoticeProof AI Risk Engine...");
    console.log("Analyzing internship notice...");

    const sampleText = `
Congratulations Student!

You have been selected for a Microsoft
work-from-home internship.

Monthly stipend: Rs. 35,000.

No interview required.

Pay 999 rupees as a registration fee
within 30 minutes to confirm your position.

Send your Aadhaar and OTP for verification.

Contact: microsoftcareer2026@example.com
`;

    try {
        const analysis = await analyzeNotice(sampleText);
        const risk = assessRisk(analysis);

        console.log("\nAnalysis completed successfully!");

        console.log(
            JSON.stringify(
                {
                    analysis,
                    risk
                },
                null,
                2
            )
        );
    } catch (error) {
        console.error("Risk analysis failed:", error);
    }
}

main();