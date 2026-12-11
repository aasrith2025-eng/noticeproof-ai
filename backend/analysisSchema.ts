
import { z } from "zod";

export const analysisSchema = z.object({
    organization_name: z.string().nullable(),
    opportunity_type: z.string().nullable(),
    contact_email: z.string().nullable(),
    salary_or_stipend: z.string().nullable(),
    scholarship_amount: z.string().nullable(),
    registration_fee: z.string().nullable(),
    payment_purpose: z.string().nullable(),
    application_deadline: z.string().nullable(),
    payment_deadline: z.string().nullable(),
    eligibility_requirements: z.string().nullable(),
    selection_process: z.string().nullable(),

    sensitive_information_requested: z.array(z.string()),
    visible_urls: z.array(z.string()),

    extracted_text: z.string(),

    content_readability: z.enum([
        "clear",
        "partial",
        "unreadable"
    ]),

    evidence: z.array(
        z.object({
            field: z.string(),
            quote: z.string()
        })
    )
});

export type NoticeAnalysis = z.infer<
    typeof analysisSchema
>;
