'use client';

import React, { useEffect } from 'react';
import VaradLogo from './VaradLogo';
import UnifiedEnquiryForm from './UnifiedEnquiryForm';
import { X } from 'lucide-react';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  defaultProduct = '',
}: EnquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[calc(100dvh-1rem)] sm:max-h-[92dvh] flex flex-col my-auto bg-neutral-950 text-white rounded-2xl sm:rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden">
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-red-600 via-red-500 to-rose-500 shrink-0" />

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <VaradLogo size="sm" />
            <div className="min-w-0">
              <h2 id="enquiry-modal-title" className="text-base sm:text-lg font-bold text-white leading-tight truncate">
                Request Technical Quotation
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-400 truncate">
                Direct enquiry for substation &amp; transmission line hardware
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation form"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body (scrolls safely with virtual keyboard using dvh) */}
        <div className="flex-1 min-h-0 px-4 py-4 sm:p-6 pb-8 overflow-y-auto overscroll-contain">
          <UnifiedEnquiryForm
            variant="modal"
            initialProduct={defaultProduct}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
