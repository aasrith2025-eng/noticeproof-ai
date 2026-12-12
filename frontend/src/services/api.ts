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

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:4000/api',
  endpoints: {
    login: '/auth/login',
    register: '/auth/register',
    resetPassword: '/auth/reset-password',
    analyze: '/analyze',
    history: '/history',
    historyById: (id: string) => `/history/${encodeURIComponent(id)}`,
    profile: '/profile',
  },
  maxUploadBytes: 10 * 1024 * 1024,
} as const;

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: ApiServiceError;
}

function buildNotConnectedError(
  endpoint: string,
  actionLabel: string
): ApiServiceError {
  return {
    code: 'SERVICE_NOT_CONNECTED',
    endpoint: `${API_CONFIG.baseUrl}${endpoint}`,
    message: `${actionLabel} is awaiting backend integration.`,
  };
}

export function buildAnalysisPayload(
  request: AnalysisRequest
): FormData | Record<string, unknown> {
  const context = [
    request.opportunityTitle && `Title: ${request.opportunityTitle}`,
    request.claimedOrganization && `Claimed organization: ${request.claimedOrganization}`,
    request.senderEmail && `Sender email: ${request.senderEmail}`,
    request.applicationUrl && `Application URL: ${request.applicationUrl}`,
  ].filter(Boolean).join('\n');

  const text = [request.rawText, context]
    .filter(Boolean)
    .join('\n\n');

  if (request.inputMode === 'screenshot' || request.inputMode === 'pdf') {
    const formData = new FormData();

    if (request.file) {
      formData.append('file', request.file);
    }

    if (text) {
      formData.append('text', text);
    }

    return formData;
  }

  return { text };
}
async function authenticate(
  endpointPath: string,
  payload: Record<string, unknown>
): Promise<ApiResult<{ user: UserProfile; token: string }>> {
  const endpoint = `${API_CONFIG.baseUrl}${endpointPath}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          endpoint,
          message: result.error || 'Authentication failed.',
        },
      };
    }

    const user: UserProfile = {
      id: result.user.id,
      fullName: result.user.name,
      email: result.user.email,
      role: 'student',
      avatarInitials: result.user.name
        .split(' ')
        .filter(Boolean)
        .map((name: string) => name[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      isDemoUser: false,
    };

    return {
      ok: true,
      data: {
        user,
        token: result.token,
      },
    };
  } catch {
    return {
      ok: false,
      error: {
        code: 'NETWORK_ERROR',
        endpoint,
        message: 'Unable to connect to the authentication server.',
      },
    };
  }
}

export const noticeProofApi = {

    async login(
    payload: AuthenticationRequest
  ): Promise<ApiResult<{ user: UserProfile; token: string }>> {
    return authenticate(API_CONFIG.endpoints.login, {
      email: payload.email,
      password: payload.password,
    });
  },

  async register(
    payload: RegistrationRequest
  ): Promise<ApiResult<{ user: UserProfile; token: string }>> {
    return authenticate(API_CONFIG.endpoints.register, {
      name: payload.fullName,
      email: payload.email,
      password: payload.password,
    });
  },

  async resetPassword(
    _payload: PasswordResetRequest
  ): Promise<ApiResult<{ requested: boolean }>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.resetPassword,
        'Password recovery service'
      ),
    };
  },

  async analyzeOpportunity(
    request: AnalysisRequest
  ): Promise<ApiResult<AnalysisResponse>> {

    const endpoint =
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.analyze}`;

    try {
      const payload = buildAnalysisPayload(request);
      const isMultipart = payload instanceof FormData;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: isMultipart
          ? undefined
          : { 'Content-Type': 'application/json' },
        body: isMultipart
          ? payload
          : JSON.stringify(payload),
        signal: AbortSignal.timeout(180000),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        return {
          ok: false,
          error: {
            code: 'NETWORK_ERROR',
            endpoint,
            message:
              result.error ||
              'Analysis failed. Please try again.',
          },
        };
      }

      const analysis = result.analysis;
      const risk = result.risk;

      if (
        !analysis ||
        !risk ||
        typeof risk.risk_score !== 'number' ||
        !Array.isArray(risk.detected_indicators) ||
        !Array.isArray(risk.recommendations)
      ) {
        throw new Error('Invalid backend analysis response.');
      }

      const riskMap: Record<
        string,
        AnalysisResponse['riskLevel']
      > = {
        LOW: 'Low Risk',
        MEDIUM: 'Medium Risk',
        HIGH: 'High Risk',
        CRITICAL: 'High Risk',
        INSUFFICIENT_EVIDENCE: 'Insufficient Evidence',
      };

      const opportunityMap: Record<
        string,
        AnalysisRequest['opportunityType']
      > = {
        internship: 'Internship',
        job: 'Job',
        scholarship: 'Scholarship',
        training: 'Training programme',
        'training programme': 'Training programme',
        certification: 'Certification course',
        'certification course': 'Certification course',
      };

      const indicators: AnalysisResponse['indicators'] =
        risk.detected_indicators.map((item: any) => ({
          id: item.id,
          ruleId: item.id,
          name: item.name,
          severity: item.critical
            ? 'Critical'
            : item.weight >= 20
              ? 'High'
              : item.weight >= 10
                ? 'Medium'
                : 'Low',
          supportingEvidence: item.evidence || '',
          explanation:
            `Matched cybersecurity rule ${item.id}: ${item.name}.`,
          recommendedAction: item.recommendation || '',
          advisoryReference: item.source || undefined,
        }));

      const rawRiskLevel =
        String(risk.risk_level).toUpperCase();

      const report: AnalysisResponse = {
        analysisId: `NP-${Date.now()}`,
        analyzedAt:
          result.timestamp || new Date().toISOString(),

        isSampleIllustrative: false,

        riskLevel:
          riskMap[rawRiskLevel] || 'Insufficient Evidence',

        riskScore: risk.risk_score,

        summary:
          `Backend assessment: ${rawRiskLevel}. ` +
          `${indicators.length} suspicious indicators detected. ` +
          `Opportunity authenticity has not been independently verified.`,

        extracted: {
          claimedOrganization:
            analysis.organization_name ?? null,

          opportunityType:
            opportunityMap[
              String(analysis.opportunity_type).toLowerCase()
            ] || 'Other',

          opportunityTitle:
            request.opportunityTitle || null,

          senderEmail:
            analysis.contact_email ?? null,

          salaryOrStipend:
            analysis.salary_or_stipend ??
            analysis.scholarship_amount ??
            null,

          registrationFee:
            analysis.registration_fee ?? null,

          applicationDeadline:
            analysis.application_deadline ?? null,

          applicationUrl:
            analysis.visible_urls?.[0] ?? null,

          recruitmentProcess:
            analysis.selection_process ?? null,
        },

        criticalWarnings: indicators.filter(
          (item) => item.severity === 'Critical'
        ),

        indicators,

        verificationStatus: 'Not Verified',

        recommendedActions: risk.recommendations,

        disclaimer:
          risk.disclaimer ||
          'Risk assessment does not guarantee opportunity authenticity.',
      };

      return {
        ok: true,
        data: report,
      };

    } catch (error) {
      return {
        ok: false,
        error: {
          code: 'NETWORK_ERROR',
          endpoint,
          message:
            error instanceof Error
              ? error.message
              : 'Unable to connect to the analysis server.',
        },
      };
    }
  },

  async getHistory(): Promise<ApiResult<AnalysisHistory[]>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.history,
        'Analysis history storage'
      ),
    };
  },

  async getHistoryById(
    id: string
  ): Promise<ApiResult<AnalysisResponse>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.historyById(id),
        'Saved report retrieval'
      ),
    };
  },

  async deleteHistoryItem(
    id: string
  ): Promise<ApiResult<{ deleted: boolean }>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.historyById(id),
        'History deletion'
      ),
    };
  },

  async getProfile(): Promise<ApiResult<UserProfile>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.profile,
        'Profile sync service'
      ),
    };
  },

  async updateProfile(
    _updates: Partial<UserProfile>
  ): Promise<ApiResult<UserProfile>> {
    return {
      ok: false,
      error: buildNotConnectedError(
        API_CONFIG.endpoints.profile,
        'Profile update service'
      ),
    };
  },
};