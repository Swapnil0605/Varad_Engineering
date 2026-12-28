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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-neutral-950 text-white rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden my-8">
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-red-600 via-red-500 to-rose-500" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <VaradLogo size="sm" />
            <div>
              <h2 id="enquiry-modal-title" className="text-lg font-bold text-white leading-tight">
                Request Technical Quotation
              </h2>
              <p className="text-xs text-neutral-400">
                Direct enquiry for substation &amp; transmission line hardware
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation form"
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[82vh] overflow-y-auto">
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
