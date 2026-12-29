'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ACCEPTED_EXTENSIONS,
  ACCEPTED_MIME_HINT,
  EnquiryFormValues,
  MAX_ATTACHMENTS,
  MAX_FILE_SIZE_BYTES,
  MAX_TOTAL_ATTACHMENT_BYTES,
  formatBytes,
  getExtension,
  validateEnquiryFields,
} from '@/lib/enquirySchema';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';

export interface UnifiedEnquiryFormProps {
  variant?: 'page' | 'modal';
  initialProduct?: string;
  onClose?: () => void;
}

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: '',
  companyName: '',
  mobileNumber: '',
  emailAddress: '',
  productRequirement: '',
  voltageLevel: '',
  quantity: '',
  additionalMessage: '',
};

export default function UnifiedEnquiryForm({
  variant = 'page',
  initialProduct = '',
  onClose,
}: UnifiedEnquiryFormProps) {
  const formId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const submittingRef = useRef(false);

  const [prevInitialProduct, setPrevInitialProduct] = useState(initialProduct);
  const [values, setValues] = useState<EnquiryFormValues>(() => ({
    ...INITIAL_VALUES,
    productRequirement: initialProduct,
  }));
  const [files, setFiles] = useState<File[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [formRenderedAt, setFormRenderedAt] = useState<number | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const id = requestAnimationFrame(() => setFormRenderedAt(Date.now()));
    return () => cancelAnimationFrame(id);
  }, []);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverErrorMessage, setServerErrorMessage] = useState('');

  if (initialProduct !== prevInitialProduct) {
    setPrevInitialProduct(initialProduct);
    setValues((prev) => ({
      ...prev,
      productRequirement: initialProduct,
    }));
    if (status === 'success') {
      setStatus('idle');
      setServerErrorMessage('');
    }
  }

  const isModal = variant === 'modal';

  const labelClass = isModal
    ? 'block text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5'
    : 'block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2';

  const sectionHeadingClass = isModal
    ? 'text-xs font-bold uppercase tracking-wider text-red-400 mb-3 pb-1.5 border-b border-white/10'
    : 'text-xs font-bold uppercase tracking-wider text-red-700 mb-3.5 pb-2 border-b border-neutral-200';

  const inputBaseClass = isModal
    ? 'w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/12 rounded-xl text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-red-500 transition-colors scroll-my-20'
    : 'w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-colors scroll-my-20';

  const errorInputClass = isModal
    ? 'border-red-500/80 focus:border-red-400'
    : 'border-red-500 focus:ring-red-600/20 focus:border-red-600';

  const helperTextClass = isModal ? 'text-[11px] text-neutral-400' : 'text-xs text-neutral-500';
  const optionalBadgeClass = isModal
    ? 'ml-1.5 text-[10px] font-medium normal-case tracking-normal text-neutral-500'
    : 'ml-1.5 text-[11px] font-medium normal-case tracking-normal text-neutral-400';

  const updateField = <K extends keyof EnquiryFormValues>(field: K, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status === 'error') {
      setStatus('idle');
      setServerErrorMessage('');
    }
  };

  const handleFilesSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(event.target.files ?? []);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (incoming.length === 0) return;

    setFileError('');
    const nextFiles = [...files];
    const errors: string[] = [];

    for (const file of incoming) {
      const ext = getExtension(file.name);
      if (!ACCEPTED_EXTENSIONS.includes(ext as (typeof ACCEPTED_EXTENSIONS)[number])) {
        errors.push(`"${file.name}" is not a supported format.`);
        continue;
      }
      if (file.size <= 0) {
        errors.push(`"${file.name}" is empty.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`"${file.name}" exceeds the 2 MB per-file limit.`);
        continue;
      }
      if (nextFiles.some((existing) => existing.name === file.name && existing.size === file.size)) {
        continue;
      }
      if (nextFiles.length >= MAX_ATTACHMENTS) {
        errors.push(`Maximum ${MAX_ATTACHMENTS} attachments allowed.`);
        break;
      }
      const nextTotal = nextFiles.reduce((sum, item) => sum + item.size, 0) + file.size;
      if (nextTotal > MAX_TOTAL_ATTACHMENT_BYTES) {
        errors.push('Total attachment size exceeds 3.5 MB.');
        continue;
      }
      nextFiles.push(file);
    }

    setFiles(nextFiles);
    if (errors.length > 0) {
      setFileError(errors.join(' '));
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
    setFileError('');
  };

  const handleResetAfterSuccess = () => {
    setValues({
      ...INITIAL_VALUES,
      productRequirement: initialProduct,
    });
    setFiles([]);
    setFieldErrors({});
    setFileError('');
    setServerErrorMessage('');
    setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const trimmedValues: EnquiryFormValues = {
      fullName: values.fullName.trim(),
      companyName: values.companyName.trim(),
      mobileNumber: values.mobileNumber.trim(),
      emailAddress: values.emailAddress.trim(),
      productRequirement: values.productRequirement.trim(),
      voltageLevel: values.voltageLevel.trim(),
      quantity: values.quantity.trim(),
      additionalMessage: values.additionalMessage.trim(),
    };

    const validationErrors = validateEnquiryFields(trimmedValues);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setStatus('idle');
      return;
    }

    if (files.length > MAX_ATTACHMENTS) {
      setFileError(`Maximum ${MAX_ATTACHMENTS} attachments allowed.`);
      return;
    }

    const totalSize = files.reduce((sum, item) => sum + item.size, 0);
    if (totalSize > MAX_TOTAL_ATTACHMENT_BYTES) {
      setFileError('Total attachment size exceeds 3.5 MB.');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFieldErrors({});
    setFileError('');
    setServerErrorMessage('');

    try {
      const formData = new FormData();
      formData.append('fullName', trimmedValues.fullName);
      formData.append('companyName', trimmedValues.companyName);
      formData.append('mobileNumber', trimmedValues.mobileNumber);
      formData.append('emailAddress', trimmedValues.emailAddress);
      formData.append('productRequirement', trimmedValues.productRequirement);
      formData.append('voltageLevel', trimmedValues.voltageLevel);
      formData.append('quantity', trimmedValues.quantity);
      formData.append('additionalMessage', trimmedValues.additionalMessage);
      formData.append('website', honeypot);
      if (formRenderedAt !== null) {
        formData.append('formRenderedAt', String(formRenderedAt));
      }

      for (const file of files) {
        formData.append('attachments', file, file.name);
      }

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        body: formData,
      });

      let payload: {
        ok?: boolean;
        deliveryMode?: 'server' | 'formsubmit';
        endpoint?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors && Object.keys(payload.fieldErrors).length > 0) {
          setFieldErrors(payload.fieldErrors);
        }
        if (payload.fieldErrors?.attachments) {
          setFileError(payload.fieldErrors.attachments);
        }
        setServerErrorMessage(payload.error || '');
        setStatus('error');
        return;
      }

      if (payload.deliveryMode === 'formsubmit') {
        const fsData = new FormData();
        fsData.append('name', trimmedValues.fullName);
        fsData.append('email', trimmedValues.emailAddress);
        fsData.append('Full Name', trimmedValues.fullName);
        fsData.append('Company Name', trimmedValues.companyName);
        fsData.append('Mobile Number', trimmedValues.mobileNumber);
        fsData.append('Email Address', trimmedValues.emailAddress);
        fsData.append('Product Requirement', trimmedValues.productRequirement);
        if (trimmedValues.voltageLevel) {
          fsData.append('Voltage Level', trimmedValues.voltageLevel);
        }
        if (trimmedValues.quantity) {
          fsData.append('Quantity', trimmedValues.quantity);
        }
        if (trimmedValues.additionalMessage) {
          fsData.append('Additional Requirements / Message', trimmedValues.additionalMessage);
        }
        fsData.append('_replyto', trimmedValues.emailAddress);
        fsData.append('_subject', 'New Product Enquiry – Varad Engineering');
        fsData.append('_template', 'table');
        fsData.append('_captcha', 'false');

        files.forEach((file, idx) => {
          const fieldKey = idx === 0 ? 'attachment' : `attachment_${idx + 1}`;
          fsData.append(fieldKey, file, file.name);
        });

        const fsResponse = await fetch(
          payload.endpoint || 'https://formsubmit.co/ajax/varadengineering2008@gmail.com',
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
            },
            body: fsData,
          }
        );

        let fsResult: { success?: boolean | string; message?: string } = {};
        try {
          fsResult = await fsResponse.json();
        } catch {
          fsResult = {};
        }

        const isDelivered =
          fsResponse.ok && (fsResult.success === true || fsResult.success === 'true');
        if (!isDelivered) {
          setServerErrorMessage(typeof fsResult.message === 'string' ? fsResult.message : '');
          setStatus('error');
          return;
        }
      }

      setValues(trimmedValues);
      setFiles([]);
      setHoneypot('');
      setStatus('success');
    } catch {
      setServerErrorMessage('');
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className={isModal ? 'py-8 text-center' : 'py-10 px-4 text-center'}>
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 ${
            isModal
              ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-600'
          }`}
        >
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className={`text-xl font-bold mb-3 ${isModal ? 'text-white' : 'text-neutral-900'}`}>
          Enquiry Submitted
        </h3>
        <p
          className={`text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-7 ${
            isModal ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          Thank you! Your enquiry has been submitted successfully. Our team will respond to your
          enquiry.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {isModal && onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-full transition-colors cursor-pointer"
            >
              Close
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleResetAfterSuccess}
            className={`px-6 py-2.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
              isModal
                ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                : 'bg-neutral-900 hover:bg-neutral-800 text-white'
            }`}
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const totalSize = files.reduce((sum, item) => sum + item.size, 0);

  return (
    <form
      action="https://formsubmit.co/varadengineering2008@gmail.com"
      method="POST"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      {/* Honeypot anti-spam field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
            isModal
              ? 'bg-red-950/50 border-red-500/40 text-red-200'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
          <div className="space-y-1">
            <p className="font-semibold">
              We couldn&apos;t submit your enquiry at this time. Please try again or contact us
              directly.
            </p>
            {serverErrorMessage && (
              <p className={`text-xs ${isModal ? 'text-red-300/90' : 'text-red-700'}`}>
                {serverErrorMessage}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Customer Information */}
      <div>
        <h3 className={sectionHeadingClass}>Customer Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`${formId}-fullName`} className={labelClass}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id={`${formId}-fullName`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Rajesh Kulkarni"
              value={values.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              className={`${inputBaseClass} ${fieldErrors.fullName ? errorInputClass : ''}`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-xs text-red-500">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-companyName`} className={labelClass}>
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              id={`${formId}-companyName`}
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              placeholder="e.g. Power Grid EPC Pvt. Ltd."
              value={values.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              aria-invalid={Boolean(fieldErrors.companyName)}
              className={`${inputBaseClass} ${fieldErrors.companyName ? errorInputClass : ''}`}
            />
            {fieldErrors.companyName && (
              <p className="mt-1.5 text-xs text-red-500">{fieldErrors.companyName}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-mobileNumber`} className={labelClass}>
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              id={`${formId}-mobileNumber`}
              name="mobileNumber"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91 98XXXXXXXX"
              value={values.mobileNumber}
              onChange={(e) => updateField('mobileNumber', e.target.value)}
              aria-invalid={Boolean(fieldErrors.mobileNumber)}
              className={`${inputBaseClass} ${fieldErrors.mobileNumber ? errorInputClass : ''}`}
            />
            {fieldErrors.mobileNumber && (
              <p className="mt-1.5 text-xs text-red-500">{fieldErrors.mobileNumber}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-emailAddress`} className={labelClass}>
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id={`${formId}-emailAddress`}
              name="emailAddress"
              type="email"
              required
              autoComplete="email"
              placeholder="procurement@company.com"
              value={values.emailAddress}
              onChange={(e) => updateField('emailAddress', e.target.value)}
              aria-invalid={Boolean(fieldErrors.emailAddress)}
              className={`${inputBaseClass} ${fieldErrors.emailAddress ? errorInputClass : ''}`}
            />
            {fieldErrors.emailAddress && (
              <p className="mt-1.5 text-xs text-red-500">{fieldErrors.emailAddress}</p>
            )}
          </div>
        </div>
      </div>

      {/* Product / Project Information */}
      <div>
        <h3 className={sectionHeadingClass}>Product / Project Information</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor={`${formId}-productRequirement`} className={labelClass}>
              Product Requirement <span className="text-red-500">*</span>
            </label>
            <textarea
              id={`${formId}-productRequirement`}
              name="productRequirement"
              required
              rows={2}
              placeholder="Specify required clamps, connectors, hardware assemblies, conductor type/size, or drawing reference..."
              value={values.productRequirement}
              onChange={(e) => updateField('productRequirement', e.target.value)}
              aria-invalid={Boolean(fieldErrors.productRequirement)}
              className={`${inputBaseClass} resize-y ${
                fieldErrors.productRequirement ? errorInputClass : ''
              }`}
            />
            {fieldErrors.productRequirement && (
              <p className="mt-1.5 text-xs text-red-500">{fieldErrors.productRequirement}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${formId}-voltageLevel`} className={labelClass}>
                Voltage Level
                <span className={optionalBadgeClass}>(Optional)</span>
              </label>
              <input
                id={`${formId}-voltageLevel`}
                name="voltageLevel"
                type="text"
                placeholder="e.g. 11 kV, 33 kV, 132 kV, 220 kV, 400 kV"
                value={values.voltageLevel}
                onChange={(e) => updateField('voltageLevel', e.target.value)}
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor={`${formId}-quantity`} className={labelClass}>
                Quantity
                <span className={optionalBadgeClass}>(Optional)</span>
              </label>
              <input
                id={`${formId}-quantity`}
                name="quantity"
                type="text"
                placeholder="e.g. 500 Nos / 100 Sets"
                value={values.quantity}
                onChange={(e) => updateField('quantity', e.target.value)}
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Attachment Upload */}
          <div>
            <label htmlFor={`${formId}-attachments`} className={labelClass}>
              Upload BOQ / Drawing / Technical Specification
              <span className={optionalBadgeClass}>(Optional)</span>
            </label>
            <div
              className={`rounded-xl border border-dashed p-4 transition-colors ${
                isModal
                  ? 'bg-white/[0.02] border-white/15 hover:border-white/30'
                  : 'bg-neutral-50/70 border-neutral-300 hover:border-red-400'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Paperclip
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isModal ? 'text-red-400' : 'text-red-600'
                    }`}
                  />
                  <div>
                    <p className={`text-xs font-medium ${isModal ? 'text-neutral-200' : 'text-neutral-700'}`}>
                      Attach BOQ, engineering drawings, or technical specifications
                    </p>
                    <p className={`${helperTextClass} mt-0.5`}>
                      Accepted: PDF, JPG, JPEG, PNG, DOC, DOCX, XLS, XLSX, DWG, DXF · Max{' '}
                      {MAX_ATTACHMENTS} files, 2 MB each (3.5 MB total)
                    </p>
                  </div>
                </div>
                <label
                  htmlFor={`${formId}-attachments`}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer shrink-0 transition-colors ${
                    isModal
                      ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                      : 'bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-300 shadow-xs'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Select Files</span>
                </label>
                <input
                  ref={fileInputRef}
                  id={`${formId}-attachments`}
                  name="attachments"
                  type="file"
                  multiple
                  accept={ACCEPTED_MIME_HINT}
                  onChange={handleFilesSelected}
                  className="sr-only"
                />
              </div>

              {files.length > 0 && (
                <div className="mt-3 pt-3 border-t border-neutral-200/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={helperTextClass}>
                      {files.length} of {MAX_ATTACHMENTS} files attached ({formatBytes(totalSize)} /{' '}
                      3.5 MB)
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {files.map((file, index) => (
                      <li
                        key={`${file.name}-${file.size}-${index}`}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs ${
                          isModal
                            ? 'bg-white/[0.05] border border-white/10 text-neutral-200'
                            : 'bg-white border border-neutral-200 text-neutral-800'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <FileText className="w-3.5 h-3.5 shrink-0 text-red-500" />
                          <span className="truncate font-medium">{file.name}</span>
                          <span className={helperTextClass}>({formatBytes(file.size)})</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(index)}
                          aria-label={`Remove ${file.name}`}
                          className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded transition-colors cursor-pointer shrink-0 ${
                            isModal
                              ? 'text-neutral-400 hover:text-red-400 hover:bg-white/10'
                              : 'text-neutral-400 hover:text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {fileError && <p className="mt-1.5 text-xs text-red-500">{fileError}</p>}
          </div>

          {/* Additional Requirements / Message */}
          <div>
            <label htmlFor={`${formId}-additionalMessage`} className={labelClass}>
              Additional Requirements / Message
              <span className={optionalBadgeClass}>(Optional)</span>
            </label>
            <textarea
              id={`${formId}-additionalMessage`}
              name="additionalMessage"
              rows={3}
              placeholder="Include conductor details, delivery location, inspection requirements, or other technical notes..."
              value={values.additionalMessage}
              onChange={(e) => updateField('additionalMessage', e.target.value)}
              className={`${inputBaseClass} resize-y`}
            />
          </div>
        </div>
      </div>

      {/* Footer / Submit */}
      <div className="pt-1 space-y-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-3.5 px-6 bg-red-600 hover:bg-red-700 disabled:bg-red-600/60 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/20 cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Technical Enquiry</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>

        <div className={`flex items-center justify-center gap-1.5 text-xs ${helperTextClass}`}>
          <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
          <span>Our team will respond to your enquiry.</span>
        </div>

        <p className={`text-center leading-relaxed ${isModal ? 'text-[11px] text-neutral-400' : 'text-[11px] sm:text-xs text-slate-500'}`}>
          <strong>Privacy Notice:</strong> Your contact details and uploaded BOQ, drawing, or technical specification files are used solely to review and respond to your enquiry and are never published or shared with third parties.
        </p>
      </div>
    </form>
  );
}
