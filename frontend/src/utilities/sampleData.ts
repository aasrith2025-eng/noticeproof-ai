import type { AnalysisResponse } from '../types';

/**
 * Separately labeled illustrative sample report used strictly for UI design preview
 * and component layout testing when no backend analysis has been run.
 * Never presented as a real analysis of user-submitted content.
 */
export const ILLUSTRATIVE_SAMPLE_REPORT: AnalysisResponse = {
  analysisId: 'SAMPLE-PREVIEW-ONLY',
  analyzedAt: '2026-12-11T10:00:00.000Z',
  isSampleIllustrative: true,
  riskLevel: 'High Risk',
  riskScore: 78,
  summary:
    'Illustrative UI preview: This sample demonstrates how structured risk indicators, extracted opportunity fields, and verification steps will render once the backend analysis engine is integrated.',
  extracted: {
    claimedOrganization: 'Apex Global Tech Solutions (Illustrative Example)',
    opportunityType: 'Internship',
    opportunityTitle: 'Summer Software Engineering Internship — Remote',
    senderEmail: 'hr.careers.apexglobal@example-mail.invalid',
    salaryOrStipend: '₹35,000 / month (claimed)',
    registrationFee: '₹1,450 refundable onboarding & ID kit fee',
    applicationDeadline: 'Within 6 hours of receipt',
    applicationUrl: 'https://apex-intern-apply.example.invalid/register',
    recruitmentProcess: 'Direct shortlisting without interview; instant offer upon fee payment',
    location: 'Remote',
  },
  criticalWarnings: [
    {
      id: 'crit-sample-1',
      ruleId: 'NP-RULE-FIN-001',
      name: 'Upfront Registration or Onboarding Fee Requested',
      severity: 'Critical',
      supportingEvidence:
        '“Candidates must remit ₹1,450 via UPI within 6 hours to confirm ID card & portal activation.”',
      explanation:
        'Legitimate corporate internships do not require applicants to pay refundable onboarding, ID kit, or portal activation fees prior to joining.',
      recommendedAction:
        'Do not make any payment or scan any QR code. Independently verify whether the organization has an active internship listing on its official website.',
      advisoryReference: 'Sample Rule Reference · Financial Lure & Advance-Fee Pattern',
    },
  ],
  indicators: [
    {
      id: 'ind-sample-2',
      ruleId: 'NP-RULE-DOM-004',
      name: 'Unverified Non-Corporate Sender Domain',
      severity: 'High',
      supportingEvidence: 'Sender address: hr.careers.apexglobal@example-mail.invalid',
      explanation:
        'The sender domain does not match an established corporate domain and cannot be confirmed against official contact records.',
      recommendedAction:
        'Compare the sender domain with the official Careers page of the claimed company.',
      advisoryReference: 'Sample Rule Reference · Domain & Sender Verification',
    },
    {
      id: 'ind-sample-3',
      ruleId: 'NP-RULE-SOC-002',
      name: 'Artificial Time Pressure & Bypassed Screening',
      severity: 'Medium',
      supportingEvidence:
        '“Direct shortlisting without interview — deadline expires in 6 hours.”',
      explanation:
        'Creating extreme urgency while skipping standard interviews is commonly used to discourage independent verification with placement cells or mentors.',
      recommendedAction:
        'Pause before responding and consult your college placement coordinator.',
    },
  ],
  verificationStatus: 'Not Verified',
  recommendedActions: [
    'Do not pay the requested registration or onboarding fee.',
    'Do not share Aadhaar, PAN, bank passbook scans, or OTPs.',
    'Open the organization’s official website manually in a new tab to check active internship openings.',
    'Confirm with your college Training & Placement Cell if this notice was circulated on campus.',
  ],
  disclaimer:
    'NoticeProof provides risk assessment and verification guidance. It does not guarantee the authenticity of an opportunity.',
};
