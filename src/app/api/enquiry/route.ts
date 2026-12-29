import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import {
  ACCEPTED_EXTENSIONS,
  MAX_ATTACHMENTS,
  MAX_FILE_SIZE_BYTES,
  MAX_TOTAL_ATTACHMENT_BYTES,
  getExtension,
  normalizeText,
  sanitizeFilename,
  validateEnquiryFields
} from '@/lib/enquirySchema';
import { EmailAttachment, isMailConfigured, sendEnquiryEmail } from '@/lib/mailer';

export const runtime = 'nodejs';

const RECIPIENT_EMAIL = process.env.ENQUIRY_TO_EMAIL || 'varadengineering2008@gmail.com';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 10;
const DUPLICATE_WINDOW_MS = 60 * 1000; // 60 seconds

const rateLimitStore = new Map<string, number[]>();
const duplicateStore = new Map<string, number>();

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isExecutableBuffer(buf: Buffer): boolean {
  if (buf.length < 2) return false;
  // Windows PE/EXE/DLL ('MZ')
  if (buf[0] === 0x4d && buf[1] === 0x5a) return true;
  // Linux ELF
  if (buf.length >= 4 && buf[0] === 0x7f && buf[1] === 0x45 && buf[2] === 0x4c && buf[3] === 0x46) {
    return true;
  }
  // Shell script shebang '#!'
  if (buf[0] === 0x23 && buf[1] === 0x21) return true;
  // Mach-O / Java class
  if (
    buf.length >= 4 &&
    ((buf[0] === 0xca && buf[1] === 0xfe && buf[2] === 0xba && buf[3] === 0xbe) ||
      (buf[0] === 0xfe && buf[1] === 0xed && buf[2] === 0xfa && (buf[3] === 0xce || buf[3] === 0xcf)))
  ) {
    return true;
  }
  return false;
}

function validateFileContent(ext: string, buf: Buffer): { valid: boolean; mime: string } {
  if (buf.length === 0) return { valid: false, mime: '' };
  if (isExecutableBuffer(buf)) return { valid: false, mime: '' };

  switch (ext) {
    case '.pdf':
      return {
        valid: buf.subarray(0, 5).toString('ascii') === '%PDF-',
        mime: 'application/pdf'
      };
    case '.jpg':
    case '.jpeg':
      return {
        valid: buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
        mime: 'image/jpeg'
      };
    case '.png':
      return {
        valid:
          buf.length >= 8 &&
          buf[0] === 0x89 &&
          buf[1] === 0x50 &&
          buf[2] === 0x4e &&
          buf[3] === 0x47 &&
          buf[4] === 0x0d &&
          buf[5] === 0x0a &&
          buf[6] === 0x1a &&
          buf[7] === 0x0a,
        mime: 'image/png'
      };
    case '.doc':
    case '.xls':
      // OLE2 Compound Binary Format
      return {
        valid:
          buf.length >= 8 &&
          buf[0] === 0xd0 &&
          buf[1] === 0xcf &&
          buf[2] === 0x11 &&
          buf[3] === 0xe0 &&
          buf[4] === 0xa1 &&
          buf[5] === 0xb1 &&
          buf[6] === 0x1a &&
          buf[7] === 0xe1,
        mime: ext === '.doc' ? 'application/msword' : 'application/vnd.ms-excel'
      };
    case '.docx': {
      const isZip = buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
      const hasDocxEntry = buf.includes('word/');
      return {
        valid: isZip && hasDocxEntry,
        mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      };
    }
    case '.xlsx': {
      const isZip = buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
      const hasXlsxEntry = buf.includes('xl/');
      return {
        valid: isZip && hasXlsxEntry,
        mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      };
    }
    case '.dwg':
      // AutoCAD DWG signature starts with "AC10"
      return {
        valid: buf.length >= 6 && buf.subarray(0, 4).toString('ascii') === 'AC10',
        mime: 'application/acad'
      };
    case '.dxf': {
      // ASCII/UTF-8 DXF contains SECTION and EOF and no null bytes
      const sample = buf.subarray(0, Math.min(buf.length, 65536));
      const hasNull = sample.includes(0x00);
      const text = sample.toString('utf8');
      const tail = buf.subarray(Math.max(0, buf.length - 4096)).toString('utf8');
      const looksHtml = /<\s*(script|html|iframe)/i.test(text);
      const hasDxfTokens = /\bSECTION\b/.test(text) && /\bEOF\b/.test(tail);
      return {
        valid: !hasNull && !looksHtml && hasDxfTokens,
        mime: 'application/dxf'
      };
    }
    default:
      return { valid: false, mime: '' };
  }
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (rateLimitStore.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (prev.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, prev);
    return false;
  }
  prev.push(now);
  rateLimitStore.set(ip, prev);
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    // Silent honeypot & ultra-fast bot timing check
    const honeypot = normalizeText(formData.get('website'), 200);
    if (honeypot) {
      return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 400 });
    }
    const renderedAtRaw = normalizeText(formData.get('formRenderedAt'), 32);
    if (renderedAtRaw) {
      const renderedAt = Number(renderedAtRaw);
      if (Number.isFinite(renderedAt) && Date.now() - renderedAt < 500) {
        return NextResponse.json(
          { ok: false, error: 'Please wait a moment before submitting your enquiry.' },
          { status: 400 }
        );
      }
    }

    const values = {
      fullName: normalizeText(formData.get('fullName'), 150),
      companyName: normalizeText(formData.get('companyName'), 200),
      mobileNumber: normalizeText(formData.get('mobileNumber'), 40),
      emailAddress: normalizeText(formData.get('emailAddress'), 200),
      productRequirement: normalizeText(formData.get('productRequirement'), 1500),
      voltageLevel: normalizeText(formData.get('voltageLevel'), 120),
      quantity: normalizeText(formData.get('quantity'), 120),
      additionalMessage: normalizeText(formData.get('additionalMessage'), 4000)
    };

    const fieldErrors = validateEnquiryFields(values);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: 'Please fix the highlighted required fields.', fieldErrors },
        { status: 400 }
      );
    }

    // Duplicate submission check (same sender email + requirement + message within 60s)
    const now = Date.now();
    for (const [k, ts] of duplicateStore.entries()) {
      if (now - ts > DUPLICATE_WINDOW_MS) duplicateStore.delete(k);
    }
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${values.emailAddress.toLowerCase()}|${values.productRequirement}|${values.additionalMessage}`)
      .digest('hex');
    const prevSubmitTs = duplicateStore.get(fingerprint);
    if (prevSubmitTs && now - prevSubmitTs < DUPLICATE_WINDOW_MS) {
      return NextResponse.json(
        { ok: false, error: 'This enquiry was just submitted. Please wait a moment before sending again.' },
        { status: 409 }
      );
    }

    // Attachment validation (extension + size + count + binary magic-byte inspection)
    const rawFiles = formData.getAll('attachments').filter((f): f is File => f instanceof File && f.size > 0);
    if (rawFiles.length > MAX_ATTACHMENTS) {
      return NextResponse.json(
        {
          ok: false,
          error: `Maximum ${MAX_ATTACHMENTS} attachments are allowed per enquiry.`,
          fieldErrors: { attachments: `Maximum ${MAX_ATTACHMENTS} attachments allowed.` }
        },
        { status: 400 }
      );
    }

    let totalBytes = 0;
    const attachments: EmailAttachment[] = [];

    for (const file of rawFiles) {
      const safeName = sanitizeFilename(file.name);
      const ext = getExtension(safeName);

      if (!ACCEPTED_EXTENSIONS.includes(ext as (typeof ACCEPTED_EXTENSIONS)[number])) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unsupported file type for "${safeName}". Accepted formats: ${ACCEPTED_EXTENSIONS.join(', ')}.`,
            fieldErrors: { attachments: `Unsupported format: ${safeName}` }
          },
          { status: 400 }
        );
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: `"${safeName}" exceeds the 2 MB per-file size limit.`,
            fieldErrors: { attachments: `${safeName} exceeds 2 MB limit.` }
          },
          { status: 400 }
        );
      }

      totalBytes += file.size;
      if (totalBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Total attachment size exceeds the 3.5 MB limit.',
            fieldErrors: { attachments: 'Total attachment size exceeds 3.5 MB.' }
          },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const contentCheck = validateFileContent(ext, buffer);
      if (!contentCheck.valid) {
        return NextResponse.json(
          {
            ok: false,
            error: `File content verification failed for "${safeName}". Please upload a valid ${ext} file.`,
            fieldErrors: { attachments: `Invalid file signature: ${safeName}` }
          },
          { status: 400 }
        );
      }

      attachments.push({
        filename: safeName,
        contentType: contentCheck.mime,
        content: buffer
      });
    }

    if (!isMailConfigured()) {
      if (process.env.ENABLE_FORMSUBMIT === 'false') {
        console.error('[enquiry] Mail service environment variables are not configured.');
        return NextResponse.json(
          { ok: false, error: 'Email service is currently unavailable.' },
          { status: 503 }
        );
      }

      const formSubmitEndpoint =
        process.env.FORMSUBMIT_URL ||
        `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`;

      return NextResponse.json({
        ok: true,
        deliveryMode: 'formsubmit',
        endpoint: formSubmitEndpoint,
        message: 'Validated for FormSubmit delivery.'
      });
    }

    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium'
    });

    const textLines = [
      'New Product Enquiry – Varad Engineering',
      '=======================================',
      `Full Name: ${values.fullName}`,
      `Company Name: ${values.companyName}`,
      `Mobile Number: ${values.mobileNumber}`,
      `Email Address: ${values.emailAddress}`,
      `Product Requirement: ${values.productRequirement}`,
      ...(values.voltageLevel ? [`Voltage Level: ${values.voltageLevel}`] : []),
      ...(values.quantity ? [`Quantity: ${values.quantity}`] : []),
      ...(values.additionalMessage ? [`Additional Requirements / Message:\n${values.additionalMessage}`] : []),
      `Attachments (${attachments.length}): ${attachments.length ? attachments.map((a) => a.filename).join(', ') : 'None'}`,
      `Submission Date & Time (IST): ${submittedAt}`
    ];

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0B192C; max-width: 640px; line-height: 1.5;">
        <h2 style="color: #E31E24; margin-bottom: 16px;">New Product Enquiry – Varad Engineering</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 200px;">Full Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.fullName)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Company Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.companyName)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Mobile Number</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.mobileNumber)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email Address</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.emailAddress)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Product Requirement</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.productRequirement)}</td></tr>
          ${values.voltageLevel ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Voltage Level</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.voltageLevel)}</td></tr>` : ''}
          ${values.quantity ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Quantity</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(values.quantity)}</td></tr>` : ''}
          ${values.additionalMessage ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold; vertical-align: top;">Additional Requirements / Message</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; white-space: pre-wrap;">${escapeHtml(values.additionalMessage)}</td></tr>` : ''}
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Attachments</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${attachments.length ? escapeHtml(attachments.map((a) => a.filename).join(', ')) : 'None'}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Submitted (IST)</td><td style="padding: 8px;">${escapeHtml(submittedAt)}</td></tr>
        </table>
      </div>
    `;

    await sendEnquiryEmail({
      to: RECIPIENT_EMAIL,
      replyTo: values.emailAddress,
      subject: 'New Product Enquiry – Varad Engineering',
      text: textLines.join('\n'),
      html: htmlBody,
      attachments
    });

    duplicateStore.set(fingerprint, now);

    return NextResponse.json({
      ok: true,
      message: 'Thank you! Your enquiry has been submitted successfully. Our team will respond to your enquiry.'
    });
  } catch (err) {
    console.error('[enquiry] Submission failed:', err instanceof Error ? err.message : 'Unknown error');
    return NextResponse.json(
      { ok: false, error: 'We could not deliver your enquiry email right now.' },
      { status: 500 }
    );
  }
}
