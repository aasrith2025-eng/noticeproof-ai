import { assessRisk } from "./riskEngine";
import type { NoticeAnalysis } from "./analysisSchema";

const base: NoticeAnalysis = {
    organization_name: null,
    opportunity_type: "internship",
    contact_email: null,
    salary_or_stipend: null,
    scholarship_amount: null,
    registration_fee: null,
    payment_purpose: null,
    application_deadline: null,
    payment_deadline: null,
    eligibility_requirements: null,
    selection_process: null,
    sensitive_information_requested: [],
    visible_urls: [],
    extracted_text: "",
    content_readability: "clear",
    evidence: []
};

const tests = [
    {
        name: "Normal internship notice",
        expectedScore: 0,
        expectedLevel: "LOW",
        analysis: {
            ...base,
            organization_name: "Example Technologies",
            registration_fee: "No fee",
            application_deadline: "December 30, 2026",
            selection_process: "Technical assessment and interview",
            extracted_text:
                "Applications are open for our internship programme. No payment is required. Candidates will complete a technical assessment and interview. Apply before December 30."
        }
    },

    {
        name: "Suspicious internship notice",
        expectedScore: 75,
        expectedLevel: "CRITICAL",
        analysis: {
            ...base,
            registration_fee: "999 rupees",
            payment_deadline: "within 30 minutes",
            selection_process: "No interview required",
            sensitive_information_requested: ["OTP"],
            extracted_text:
                "You have been selected for an internship. No interview required. Pay 999 rupees as a registration fee within 30 minutes to confirm your position. Send your OTP for verification."
        }
    },

    {
        name: "Suspicious financial information request",
        expectedScore: 25,
        expectedLevel: "LOW",
        analysis: {
            ...base,
            sensitive_information_requested: ["Bank account details"],
            extracted_text:
                "To apply for our internship programme, send your bank account details by email for verification."
        }
    },

    {
        name: "Normal application deadline",
        expectedScore: 0,
        expectedLevel: "LOW",
        analysis: {
            ...base,
            application_deadline: "Tomorrow",
            extracted_text:
                "Applications for the internship close tomorrow. Interested students should submit their resume before the deadline."
        }
    },

    {
        name: "Security awareness notice",
        expectedScore: 0,
        expectedLevel: "LOW",
        analysis: {
            ...base,
            extracted_text:
                "Students should remain alert. Never share your OTP or password with any recruiter. No payment is required."
        }
    },

    {
        name: "Incomplete notice",
        expectedScore: 0,
        expectedLevel: "INSUFFICIENT_EVIDENCE",
        analysis: {
            ...base,
            extracted_text: "Apply now."
        }
    },

    {
        name: "Suspicious scholarship notice",
        expectedScore: 40,
        expectedLevel: "CRITICAL",
        analysis: {
            ...base,
            opportunity_type: "scholarship",
            scholarship_amount: "25000 rupees",
            registration_fee: "799 rupees",
            payment_deadline: "within 2 hours",
            sensitive_information_requested: ["OTP"],
            extracted_text:
                "You have been selected for a scholarship worth 25000 rupees. Pay 799 rupees as a processing fee within 2 hours. Send your OTP for verification."
        }
    }
];

let passed = 0;

for (const test of tests) {
    const result = assessRisk(test.analysis);

    const success =
        result.risk_score === test.expectedScore &&
        result.risk_level === test.expectedLevel;

    console.log("\n================================");
    console.log(test.name);
    console.log("================================");

    console.log("Expected score:", test.expectedScore);
    console.log("Actual score:", result.risk_score);

    console.log("Expected level:", test.expectedLevel);
    console.log("Actual level:", result.risk_level);

    console.log(
        "Detected rules:",
        result.detected_indicators.map(rule => rule.id)
    );

    console.log("Result:", success ? "PASS" : "FAIL");

    if (success) passed++;
}

console.log("\n================================");
console.log("FINAL TEST SUMMARY");
console.log("================================");
console.log(`Passed: ${passed}/${tests.length}`);
console.log(`Failed: ${tests.length - passed}/${tests.length}`);

if (passed !== tests.length) {
    process.exitCode = 1;
}