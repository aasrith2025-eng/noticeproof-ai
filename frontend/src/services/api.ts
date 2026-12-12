import type {
  AnalysisHistory,
  AnalysisRequest,
  AnalysisResponse,
  ApiServiceError,
  AuthenticationRequest,
  PasswordResetRequest,
  RegistrationRequest,
  UserProfile,
} from '../types';

/**
 * NoticeProof Centralized REST API Service Layer
 * ----------------------------------------------
 * Prepared for future PHP or Node.js REST API integration.
 * During this frontend-only development stage, endpoints are configured
 * structurally and return explicit SERVICE_NOT_CONNECTED responses rather than
 * calling non-existent endpoints or fabricating authentication/analysis data.
 */

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  endpoints: {
    login: '/auth/login',
    register: '/auth/register',
    resetPassword: '/auth/reset-password',
    analyze: '/analyze',
    history: '/history',
    historyById: (id: string) => `/history/${encodeURIComponent(id)}`,
    profile: '/profile',
  },
  maxUploadBytes: 10 * 1024 * 1024, // Configurable 10 MB prototype limit
} as const;

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: ApiServiceError;
}

function buildNotConnectedError(endpoint: string, actionLabel: string): ApiServiceError {
  return {
    code: 'SERVICE_NOT_CONNECTED',
    endpoint: `${API_CONFIG.baseUrl}${endpoint}`,
    message: `${actionLabel} is not connected to a live backend yet. This frontend is ready for REST API integration at ${API_CONFIG.baseUrl}${endpoint}.`,
  };
}

/**
 * Future integration helper: builds FormData for multipart screenshot/PDF uploads
 * or JSON payload for text submissions.
 */
export function buildAnalysisPayload(request: AnalysisRequest): FormData | Record<string, unknown> {
  if (request.inputMode === 'screenshot' || request.inputMode === 'pdf') {
    const formData = new FormData();
    formData.append('inputMode', request.inputMode);
    formData.append('opportunityType', request.opportunityType);
    if (request.opportunityTitle) formData.append('opportunityTitle', request.opportunityTitle);
    if (request.claimedOrganization) formData.append('claimedOrganization', request.claimedOrganization);
    if (request.senderEmail) formData.append('senderEmail', request.senderEmail);
    if (request.applicationUrl) formData.append('applicationUrl', request.applicationUrl);
    if (request.file) formData.append('file', request.file);
    formData.append('privacyAcknowledged', String(request.privacyAcknowledged));
    return formData;
  }

  return {
    inputMode: request.inputMode,
    opportunityTitle: request.opportunityTitle || undefined,
    opportunityType: request.opportunityType,
    claimedOrganization: request.claimedOrganization || undefined,
    senderEmail: request.senderEmail || undefined,
    applicationUrl: request.applicationUrl || undefined,
    rawText: request.rawText || '',
    privacyAcknowledged: request.privacyAcknowledged,
  };
}

export const noticeProofApi = {
  // POST /api/auth/login
  async login(_payload: AuthenticationRequest): Promise<ApiResult<{ user: UserProfile; token: string }>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.login, 'Authentication service'),
    };
  },

  // POST /api/auth/register
  async register(_payload: RegistrationRequest): Promise<ApiResult<{ user: UserProfile }>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.register, 'Account registration service'),
    };
  },

  // POST /api/auth/reset-password
  async resetPassword(_payload: PasswordResetRequest): Promise<ApiResult<{ requested: boolean }>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.resetPassword, 'Password recovery service'),
    };
  },

  // POST /api/analyze
  async analyzeOpportunity(request: AnalysisRequest): Promise<ApiResult<AnalysisResponse>> {
    // Prepare payload cleanly for future integration without transmitting externally
    void buildAnalysisPayload(request);
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.analyze, 'Opportunity analysis engine'),
    };
  },

  // GET /api/history
  async getHistory(): Promise<ApiResult<AnalysisHistory[]>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.history, 'Analysis history storage'),
    };
  },

  // GET /api/history/:id
  async getHistoryById(id: string): Promise<ApiResult<AnalysisResponse>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.historyById(id), 'Saved report retrieval'),
    };
  },

  // DELETE /api/history/:id
  async deleteHistoryItem(id: string): Promise<ApiResult<{ deleted: boolean }>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.historyById(id), 'History deletion'),
    };
  },

  // GET /api/profile
  async getProfile(): Promise<ApiResult<UserProfile>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.profile, 'Profile sync service'),
    };
  },

  // PATCH /api/profile
  async updateProfile(_updates: Partial<UserProfile>): Promise<ApiResult<UserProfile>> {
    return {
      ok: false,
      error: buildNotConnectedError(API_CONFIG.endpoints.profile, 'Profile update service'),
    };
  },
};
