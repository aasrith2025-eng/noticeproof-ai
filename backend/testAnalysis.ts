
import { analyzeNotice } from "./geminiService";

async function main() {
    const sampleNotice = `
  Congratulations Student!

  You have been selected for a Microsoft
  work-from-home internship.

  Monthly stipend: Rs. 35,000.

  No interview required.

  Pay Rs. 999 as a registration fee
  within 30 minutes to confirm your position.

  Send your Aadhaar and OTP for verification.

  Contact: microsoftcareer2026@example.com
  `;

    try {
        console.log("Analyzing opportunity...");
        console.log("Please wait...\n");

        const result = await analyzeNotice(sampleNotice);

        console.log("Analysis completed successfully!");
        console.log(JSON.stringify(result, null, 2));

    } catch (error: any) {
        console.error("Analysis failed.");
        console.error(
            "Status:",
            error?.status ?? "Local validation or request error"
        );
        process.exitCode = 1;
    }
}

main();
