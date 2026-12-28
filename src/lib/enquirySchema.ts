export const ACCEPTED_EXTENSIONS = [
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.dwg',
  '.dxf'
] as const;

export const ACCEPTED_MIME_HINT = ACCEPTED_EXTENSIONS.join(',');

export const MAX_ATTACHMENTS = 3;
export const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB per file
export const MAX_TOTAL_ATTACHMENT_BYTES = Math.floor(3.5 * 1024 * 1024); // 3.5 MB total (safe margin under Vercel 4.5 MB limit)

export interface EnquiryFormValues {
  fullName: string;
  companyName: string;
  mobileNumber: string;
  emailAddress: string;
  productRequirement: string;
  voltageLevel: string;
  quantity: string;
  additionalMessage: string;
}

export function normalizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function sanitizeFilename(rawName: string): string {
  const base = rawName.replace(/.*[\\/]/, '').trim();
  const safe = base.replace(/[^a-zA-Z0-9._-]/g, '_');
  if (!safe || safe.startsWith('.')) {
    return `attachment_${Date.now()}`;
  }
  return safe.slice(0, 120);
}

export function getExtension(filename: string): string {
  const dot = filename.lastIndexOf('.');
  if (dot <= 0) return '';
  return filename.slice(dot).toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  if (!/^[+\d\s().-]+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 18;
}

export function validateEnquiryFields(values: EnquiryFormValues): Record<string, string> {
  const errors: Record<string, string> = {};

  const fullName = values.fullName.trim();
  const companyName = values.companyName.trim();
  const mobileNumber = values.mobileNumber.trim();
  const emailAddress = values.emailAddress.trim();
  const productRequirement = values.productRequirement.trim();

  if (!fullName) {
    errors.fullName = 'Full Name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Please enter a valid full name.';
  }

  if (!companyName) {
    errors.companyName = 'Company Name is required.';
  }

  if (!mobileNumber) {
    errors.mobileNumber = 'Mobile Number is required.';
  } else if (!isValidPhone(mobileNumber)) {
    errors.mobileNumber = 'Please enter a valid mobile number (7 to 18 digits).';
  }

  if (!emailAddress) {
    errors.emailAddress = 'Email Address is required.';
  } else if (!isValidEmail(emailAddress)) {
    errors.emailAddress = 'Please enter a valid email address.';
  }

  if (!productRequirement) {
    errors.productRequirement = 'Product Requirement is required.';
  }

  return errors;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
