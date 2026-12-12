export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB configurable limit

export const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
export const ALLOWED_PDF_TYPES = ['application/pdf'];

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    return Boolean(parsed.hostname && parsed.hostname.includes('.'));
  } catch {
    return false;
  }
}

export interface PasswordStrengthResult {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Empty' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  checks: {
    minLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  if (!password) {
    return { score: 0, label: 'Empty', checks };
  }

  let points = 0;
  if (checks.minLength) points += 1;
  if (checks.hasUppercase && checks.hasLowercase) points += 1;
  if (checks.hasNumber) points += 1;
  if (checks.hasSpecial) points += 1;

  const score = Math.min(4, Math.max(1, points)) as 1 | 2 | 3 | 4;
  const labelMap: Record<1 | 2 | 3 | 4, PasswordStrengthResult['label']> = {
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
  };

  return {
    score,
    label: labelMap[score],
    checks,
  };
}

export function validateScreenshotFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const validExt = lowerName.endsWith('.png') || lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg');
  if (!ALLOWED_IMAGE_TYPES.includes(file.type) && !validExt) {
    return 'Unsupported file format. Please select a PNG, JPG, or JPEG screenshot.';
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return 'File exceeds the 10 MB prototype upload limit. Please choose a smaller screenshot.';
  }
  if (file.size === 0) {
    return 'Selected file appears to be empty.';
  }
  return null;
}

export function validatePdfFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const validExt = lowerName.endsWith('.pdf');
  if (!ALLOWED_PDF_TYPES.includes(file.type) && !validExt) {
    return 'Unsupported file format. Please select a valid PDF document (.pdf).';
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return 'PDF exceeds the 10 MB prototype upload limit. Please upload a smaller document.';
  }
  if (file.size === 0) {
    return 'Selected PDF document appears to be empty.';
  }
  return null;
}
