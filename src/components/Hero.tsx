'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck2, ShieldCheck, FileText } from 'lucide-react';

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback (video remains muted so will play automatically)
      });
    }
  }, []);

  return (
    <section className="relative w-full bg-slate-950 text-white overflow-hidden min-h-[420px] sm:min-h-[480px] lg:min-h-[calc(100svh-76px)] lg:max-h-[680px] flex items-start">
      {/* Background Substation Video with Exact-Match Frame 0 Poster */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-video-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0 transition-opacity duration-500"
      >
        <source src="/videos/substation-background.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay for Crisp Text & Credential Readability Across Viewports */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35 sm:from-slate-950/85 sm:via-slate-950/45 sm:to-slate-950/15" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 sm:pt-7 sm:pb-10 lg:pt-6 lg:pb-8 w-full">
        <div className="max-w-2xl lg:max-w-3xl space-y-3 sm:space-y-4">
          {/* Category / Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs md:text-sm font-bold tracking-wider text-white uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            <span className="w-6 sm:w-8 h-0.5 bg-[#E31E24] shadow-[0_1px_3px_rgba(0,0,0,0.8)]" />
            <span>Power Transmission &amp; Infrastructure</span>
          </div>

          {/* Large Bold Headline (Original Size Preserved) */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.15] sm:leading-[1.1] font-sans drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            <span className="block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Engineering Connections.</span>
            <span className="block text-[#E31E24] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Powering Infrastructure.
            </span>
          </h1>

          {/* Supporting Description */}
          <p className="text-xs sm:text-base lg:text-lg text-slate-100 font-medium leading-relaxed max-w-2xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            Manufacturer of Substation Clamps &amp; Connectors, Substation Hardware and Transmission Line Hardware for 11 kV to 400 kV applications.
          </p>

          {/* Company Credentials / Trust Indicators */}
          <div className="flex flex-col sm:flex-row sm:items-stretch gap-2.5 sm:gap-3.5 pt-0.5 max-w-2xl">
            {/* Credential 1: Established in 2003 */}
            <div className="inline-flex items-center gap-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 px-4 py-2 sm:py-2.5 shadow-lg sm:shrink-0">
              <div className="w-9 h-9 rounded-lg bg-[#E31E24]/15 border border-[#E31E24]/40 flex items-center justify-center text-[#E31E24] flex-shrink-0">
                <CalendarCheck2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  Established in 2003
                </span>
                <span className="block text-[11px] text-slate-300 leading-snug mt-0.5">
                  Pune Manufacturing Facility
                </span>
              </div>
            </div>

            {/* Credential 2: MSETCL Approved Vendor with Exact Approved Scope */}
            <div className="inline-flex items-start sm:items-center gap-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 px-4 py-2 sm:py-2.5 shadow-lg">
              <div className="w-9 h-9 rounded-lg bg-[#E31E24]/15 border border-[#E31E24]/40 flex items-center justify-center text-[#E31E24] flex-shrink-0 mt-0.5 sm:mt-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  MSETCL Approved Vendor
                </span>
                <span className="block text-[11px] text-slate-200 leading-snug mt-0.5">
                  Approved Vendor for Substation and Line Hardware, Clamps &amp; Connectors.
                </span>
              </div>
            </div>
          </div>

          {/* Primary & Secondary Banner CTA Buttons */}
          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all active:scale-95 cursor-pointer"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {onOpenEnquiry ? (
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold text-sm tracking-wide border border-white/35 hover:border-white/60 shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#E31E24]" />
                <span>Request a Quotation</span>
              </button>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold text-sm tracking-wide border border-white/35 hover:border-white/60 shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#E31E24]" />
                <span>Request a Quotation</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
