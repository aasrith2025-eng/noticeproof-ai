import { withRetry } from "./retry";

async function main() {
    let attempts = 0;

    console.log("Testing automatic API retry...\n");

    const result = await withRetry(async () => {
        attempts++;

        if (attempts < 3) {
            throw Object.assign(
                new Error("Simulated service unavailable"),
                { status: 503 }
            );
        }

        return "NoticeProof AI retry successful!";
    });

    console.log("\nResult:", result);
    console.log("Total attempts:", attempts);
    console.log("TEST: PASS");
}

main().catch(error => {
    console.error("TEST: FAIL", error);
    process.exitCode = 1;
});