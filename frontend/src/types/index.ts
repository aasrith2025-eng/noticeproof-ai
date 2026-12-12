export type OpportunityType =
  | 'Internship'
  | 'Job'
  | 'Scholarship'
  | 'Training programme'
  | 'Certification course'
  | 'Other';

export type RiskLevel =
  | 'Low Risk'
  | 'Medium Risk'
  | 'High Risk'
  | 'Insufficient Evidence';

export type IndicatorSeverity = 'Critical' | 'High' | 'Medium' | 'Low';

export type ScannerInputMode = 'text' | 'screenshot' | 'pdf';

export type VerificationStatus =
  | 'Not Verified'
  | 'In Progress'
  | 'Independently Reviewed';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  institution?: string;
  role: 'student' | 'graduate' | 'jobseeker';
  avatarInitials: string;
  isDemoUser: boolean;
  createdAt?: string;
}

export interface AuthenticationRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegistrationRequest {
  fullName: string;
  email: string;
  institution?: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface PasswordResetRequest {
  email: string;
}

export interface AnalysisRequest {
  inputMode: ScannerInputMode;
  opportunityTitle?: string;
  opportunityType: OpportunityType;
  claimedOrganization?: string;
  senderEmail?: string;
  applicationUrl?: string;
  rawText?: string;
  file?: File | null;
  privacyAcknowledged: boolean;
}

export interface ExtractedOpportunity {
  claimedOrganization: string | null;
  opportunityType: OpportunityType;
  opportunityTitle: string | null;
  senderEmail: string | null;
  salaryOrStipend: string | null;
  registrationFee: string | null;
  applicationDeadline: string | null;
  applicationUrl: string | null;
  recruitmentProcess: string | null;
  contactPhone?: string | null;
  location?: string | null;
}

export interface RiskIndicator {
  id: string;
  ruleId: string;
  name: string;
  severity: IndicatorSeverity;
  supportingEvidence: string;
  explanation: string;
  recommendedAction: string;
  advisoryReference?: string;
}

export interface VerificationTask {
  id: string;
  order: number;
  title: string;
  description: string;
  category: 'Identity' | 'Domain' | 'Financial' | 'Process' | 'Security';
  completed: boolean;
}

export interface AnalysisResponse {
  analysisId: string;
  analyzedAt: string;
  isSampleIllustrative?: boolean;
  riskLevel: RiskLevel;
  riskScore: number; // 0 to 100 representing matched risk indicators, NOT fraud probability
  summary: string;
  extracted: ExtractedOpportunity;
  criticalWarnings: RiskIndicator[];
  indicators: RiskIndicator[];
  verificationStatus: VerificationStatus;
  recommendedActions: string[];
  disclaimer: string;
}

export interface AnalysisHistory {
  id: string;
  opportunityName: string;
  organization: string;
  opportunityType: OpportunityType;
  analyzedAt: string;
  riskLevel: RiskLevel;
  riskScore: number;
  verificationStatus: VerificationStatus;
  report?: AnalysisResponse;
}

export interface AppearancePreferences {
  compactDensity: boolean;
  reduceMotion: boolean;
  sidebarDefaultCollapsed: boolean;
  notifyChecklistReminders: boolean;
  notifySafetyAdvisories: boolean;
}

export interface ApiServiceError {
  code: 'SERVICE_NOT_CONNECTED' | 'VALIDATION_ERROR' | 'NETWORK_ERROR';
  message: string;
  endpoint: string;
}
