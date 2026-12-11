import fs from "node:fs";
import path from "node:path";
import type { NoticeAnalysis } from "./analysisSchema";

const rulesPath = path.resolve(
    process.cwd(),
    "../data/scamRules.json"
);

const config = JSON.parse(
    fs.readFileSync(rulesPath, "utf-8")
);

interface RiskIndicator {
    id: string;
    name: string;
    weight: number;
    evidence: string;
    recommendation: string;
    source: string | null;
    critical: boolean;
}

export function assessRisk(analysis: NoticeAnalysis) {
    const indicators: RiskIndicator[] = [];

    const text = analysis.extracted_text || "";
    const type = analysis.opportunity_type || "";
    const selection = analysis.selection_process || "";
    const deadline = analysis.payment_deadline || "";

    const isRecruitment =
        /internship|job|employment|recruitment/i.test(type);

    const isScholarship =
        /scholarship|financial aid|education grant/i.test(type);

    function addRule(id: string, evidence: string) {
        const rule = config.rules.find(
            (r: any) => r.id === id
        );

        if (!rule || !evidence) return;

        indicators.push({
            id: rule.id,
            name: rule.name,
            weight: rule.weight,
            evidence,
            recommendation: rule.recommendation,
            source: rule.source || null,
            critical: rule.critical === true
        });
    }

    const sentences = text
        .split(/\r?\n|(?<!\bRs)(?<!\bMr)(?<!\bMrs)(?<!\bDr)\.(?=\s|$)|[!?]+/i)
        .map(s => s.trim())
        .filter(Boolean);

    function findEvidence(pattern: RegExp) {
        return sentences.find(sentence =>
            pattern.test(sentence) &&
            !/\b(do not|don't|never|no payment|not required|avoid sharing|warning)\b/i.test(
                sentence
            )
        );
    }

    // R001 - Suspicious upfront payment

    // R001 - Suspicious upfront payment

    // R001 - Suspicious upfront payment

    const paymentEvidence = findEvidence(
        /\b(pay|deposit|transfer|payment required)\b.{0,150}\b(fee|confirm|secure|position|offer|claim|release|receive)\b/i
    );

    const scholarshipPayment =
        isScholarship &&
        /\b(claim|release|receive|disburse|confirm|secure|processing fee)\b/i.test(
            text + " " + (analysis.payment_purpose || "")
        );

    if (
        (isRecruitment || scholarshipPayment) &&
        analysis.registration_fee &&
        !/^(0|free|none|no fee)$/i.test(
            analysis.registration_fee.trim()
        ) &&
        paymentEvidence
    ) {
        addRule("R001", paymentEvidence);
    }

    // R002 - Suspicious financial information request

    // R002 - Suspicious financial information request

    const financialEvidence = findEvidence(
        /\b(send|share|provide|submit|reply|forward|disclose)\b.{0,150}\b(bank account|bank details|card details|credit card|debit card)\b/i
    );

    if (
        (isRecruitment || isScholarship) &&
        financialEvidence &&
        !/payroll|onboarding|official disbursement portal/i.test(
            financialEvidence
        )
    ) {
        addRule("R002", financialEvidence);
    }

    // R003 - Email domain inconsistency
    // Not evaluated until an independently verified
    // organization-domain database is available.

    // R004 - Artificial urgency

    const urgentEvidence = findEvidence(
        /\b(pay|send|share|transfer|deposit)\b.{0,150}\b(immediately|within\s+\d+\s*(minutes?|hours?)|right now|urgent)\b/i
    );

    if (urgentEvidence) {
        addRule("R004", urgentEvidence);
    } else if (
        paymentEvidence &&
        /immediately|within\s+\d+\s*(minutes?|hours?)|right now/i.test(
            deadline
        )
    ) {
        addRule("R004", paymentEvidence + " | " + deadline);
    }

    // R005 - Suspicious recruitment process

    const guaranteedSelection =
        /you have been selected|guaranteed job|guaranteed employment|guaranteed selection|direct selection|guaranteed an internship|guaranteed internship/i.test(
            text
        );

    const suspiciousSelection =
        /no interview|no assessment|no evaluation|no screening|without any screening|without interview|without assessment|without any interview/i.test(
            selection + " " + text
        );

    if (
        isRecruitment &&
        guaranteedSelection &&
        suspiciousSelection
    ) {
        addRule("R005", selection || text);
    }

    // R006 - Questionable compensation
    // A large stipend alone must not trigger a rule.

    const earningsEvidence = findEvidence(
        /\b(guaranteed earnings|earn lakhs|unlimited income|get rich|earn money without working)\b/i
    );

    if (
        earningsEvidence &&
        /no work|without working|no duties|no effort/i.test(text)
    ) {
        addRule("R006", earningsEvidence);
    }

    // R007 - Credential disclosure request

    const credentialEvidence = findEvidence(
        /\b(send|share|provide|submit|disclose|forward|tell|reply)\b.{0,150}\b(otps?|passwords?|banking pins?|upi pins?|one.time passwords?)\b/i
    );

    if (credentialEvidence) {
        addRule("R007", credentialEvidence);
    }

    // Calculate the total risk indicator score.

    const rawScore = indicators.reduce(
        (total, item) => total + item.weight,
        0
    );

    const riskScore = Math.min(
        rawScore,
        config.assessment.maximumScore
    );

    const criticalFlag = indicators.some(
        item => item.critical
    );

    let riskLevel: string;

    if (criticalFlag && config.assessment.criticalOverride) {
        riskLevel = "CRITICAL";
    } else if (
        analysis.content_readability === "unreadable" ||
        text.trim().length < 30 ||
        (
            indicators.length === 0 &&
            !analysis.organization_name &&
            !analysis.contact_email &&
            !analysis.application_deadline &&
            !analysis.eligibility_requirements &&
            !analysis.selection_process &&
            analysis.visible_urls.length === 0
        )
    ) {
        riskLevel = "INSUFFICIENT_EVIDENCE";
    } else if (
        riskScore >= config.assessment.highRiskMinimum
    ) {
        riskLevel = "HIGH";
    } else if (
        riskScore > config.assessment.lowRiskMaximum ||
        indicators.some(item => item.id === "R002")
    ) {
        riskLevel = "MEDIUM";
    } else {
        riskLevel = "LOW";
    }

    return {
        risk_score: riskScore,
        risk_level: riskLevel,
        critical_flag: criticalFlag,
        total_indicators: indicators.length,
        detected_indicators: indicators,

        recommendations: [
            ...new Set(
                indicators.map(item => item.recommendation)
            ),
            "Confirm the opportunity using independent official sources."
        ],

        verification_status: "NOT_VERIFIED",

        checks_not_performed: [
            "Independent official email domain verification",
            "Opportunity authenticity verification"
        ],

        rule_version: config.version,
        disclaimer: config.assessment.disclaimer
    };
}