'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnifiedEnquiryForm from '@/components/UnifiedEnquiryForm';
import { COMPANY_DETAILS } from '@/data/products';

import LocationMap from '@/components/LocationMap';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ExternalLink
} from 'lucide-react';

function ContactContent() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') || '';
  const typeParam = searchParams.get('type') || '';
  const subjectParam = searchParams.get('subject') || '';

  const resolvedInitialProduct =
    subjectParam ||
    productParam ||
    (typeParam.toLowerCase() === 'test reports' ? 'Request for Product Test Reports' : '');

  const workingHours = [
    { day: 'Monday', hours: '9:00 AM – 8:00 PM', isOff: false },
    { day: 'Tuesday', hours: '9:00 AM – 8:00 PM', isOff: false },
    { day: 'Wednesday', hours: '9:00 AM – 8:00 PM', isOff: false },
    { day: 'Thursday', hours: 'Weekly Off', isOff: true },
    { day: 'Friday', hours: '9:00 AM – 8:00 PM', isOff: false },
    { day: 'Saturday', hours: '9:00 AM – 8:00 PM', isOff: false },
    { day: 'Sunday', hours: '9:00 AM – 8:00 PM', isOff: false }
  ];

  const verifiedCompanyDestination =
    'M/s. Varad Engineering, Plot No. 78, Gat No. 447, Near Vinzai Company, Wadmukhwadi, Charholi, Pune - 412105, Maharashtra, India';

  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    verifiedCompanyDestination
  )}`;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-[#E31E24] selection:text-white">
      {/* =========================================================================
          SECTION 1: CINEMATIC HERO SECTION (Refined Height & Typography)
          Full-width industrial sunset substation background with transparent navbar
         ========================================================================= */}
      <section className="relative min-h-[58vh] sm:min-h-[62vh] lg:min-h-[66vh] xl:min-h-[68vh] bg-[#040810] text-white flex flex-col justify-between overflow-hidden">
        {/* Full-Width Panoramic Background Image */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/images/contact-hero-bg.jpg"
            alt="Electrical Substation and Power Transmission Infrastructure at Sunset"
            fill
            sizes="100vw"
            className="object-cover object-center sm:object-[center_35%]"
            priority
          />
          {/* Subtle Dark Navy / Twilight Vignette Overlay ensuring clear readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#040810]/90 via-[#040810]/35 to-[#040810]/60" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#040810]/20 to-[#040810]/65" />
        </div>

        {/* 1. Transparent Integrated Navbar */}
        <Header variant="transparent" activePage="Contact Us" />

        {/* 2. Centered Hero Typography Layer (Balanced ~65-70vh Scale) */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-14">
          {/* Small Eyebrow Text: CONTACT US */}
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-slate-300 mb-3 sm:mb-4">
            <span className="w-5 sm:w-7 h-0.5 bg-[#E31E24]" />
            <span>CONTACT US</span>
            <span className="w-5 sm:w-7 h-0.5 bg-[#E31E24]" />
          </div>

          {/* Main Heading: LET'S BUILD WITH PRECISION. (Reduced ~18% for balanced scale) */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[58px] font-black tracking-tight uppercase leading-[1.12] font-sans mb-3 sm:mb-4 drop-shadow-md">
            <span className="text-white block">LET’S BUILD WITH</span>
            <span className="text-[#E31E24] block">PRECISION.</span>
          </h1>

          {/* Supporting Line: 16–18px on desktop */}
          <p className="text-sm sm:text-base lg:text-[17px] text-slate-200 font-normal tracking-wide max-w-xl mx-auto drop-shadow-sm">
            Engineering connections. Powering progress.
          </p>
        </div>

        {/* Bottom subtle anchor spacer */}
        <div className="h-2 sm:h-4" />
      </section>

      <main className="flex-grow">

        {/* =========================================================================
            SECTION 2: MAIN 2-COLUMN SPLIT (Light Gray / Slate Background)
            Left: Contact Form ("SEND US A MESSAGE")
            Right: Contact Info Cards ("CONTACT DETAILS")
           ========================================================================= */}
        <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* -------------------------------------------------------------------
                  LEFT COLUMN: SEND US A MESSAGE (Contact Form ~60%)
                 ------------------------------------------------------------------- */}
              <div id="contact-form" className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-slate-200 shadow-sm scroll-mt-28">
                {/* Section Header */}
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24] mb-2">
                    <span>— SEND US A MESSAGE</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C] font-sans">
                    Get in Touch With Our Team
                  </h2>
                  <p className="text-sm text-slate-600 mt-2">
                    Share your requirement or BOQ with us. Our team will respond to your enquiry.
                  </p>
                </div>

                <UnifiedEnquiryForm
                  variant="page"
                  initialProduct={resolvedInitialProduct}
                />
              </div>

              {/* -------------------------------------------------------------------
                  RIGHT COLUMN: CONTACT DETAILS (Cards ~40%)
                 ------------------------------------------------------------------- */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24] mb-2">
                    <span>— CONTACT DETAILS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C] font-sans uppercase">
                    VARAD ENGINEERING
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">Let&apos;s discuss your requirement.</p>
                </div>

                {/* Info Cards Stack */}
                <div className="space-y-4 pt-2">
                  {/* Phone & WhatsApp Card */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-red-100 hover:shadow-md transition-all flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs text-slate-500 font-medium block">
                        Mobile / WhatsApp
                      </span>
                      <a
                        href={`tel:${COMPANY_DETAILS.phone.replace(/\s+/g, '')}`}
                        className="text-base sm:text-lg font-bold text-[#0B192C] hover:text-[#E31E24] transition-colors mt-0.5 block"
                      >
                        {COMPANY_DETAILS.displayPhone}
                      </a>
                      <span className="text-xs text-slate-600 font-medium block mt-1">
                        Contact Person: {COMPANY_DETAILS.contactPerson}
                      </span>
                      <div className="pt-2.5 flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${COMPANY_DETAILS.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B192C] text-xs font-semibold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#E31E24]" />
                          <span>Call Now</span>
                        </a>
                        <a
                          href={`https://wa.me/${COMPANY_DETAILS.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Varad Engineering, I would like to discuss my requirements.')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 text-emerald-800 text-xs font-semibold transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email Card */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-red-100 hover:shadow-md transition-all flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-slate-500 font-medium block">
                        Email
                      </span>
                      <a
                        href={`mailto:${COMPANY_DETAILS.email}`}
                        className="text-base sm:text-lg font-bold text-[#0B192C] hover:text-[#E31E24] transition-colors mt-0.5 block break-all"
                      >
                        {COMPANY_DETAILS.email}
                      </a>
                      <span className="text-xs text-slate-500 block mt-1">
                        Our team will respond to your enquiry.
                      </span>
                    </div>
                  </div>

                  {/* Factory Address Card */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-red-100 hover:shadow-md transition-all flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] flex-shrink-0 group-hover:scale-110 transition-transform mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-slate-500 font-medium block">
                        Factory Address
                      </span>
                      <address className="not-italic text-sm sm:text-[15px] font-semibold text-[#0B192C] leading-relaxed mt-0.5">
                        {COMPANY_DETAILS.address.full}
                      </address>
                      <a
                        href={googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E31E24] hover:underline mt-2.5"
                      >
                        <span>Open Directions in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Working Hours Card (Full 7-Day Schedule) */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-red-100 hover:shadow-md transition-all flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] flex-shrink-0 group-hover:scale-110 transition-transform mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-slate-500 font-medium block mb-2.5">
                        Working Hours
                      </span>
                      <div className="divide-y divide-slate-100 border-t border-b border-slate-100 text-xs sm:text-[13px]">
                        {workingHours.map((item) => (
                          <div
                            key={item.day}
                            className="py-1.5 flex items-center justify-between gap-3"
                          >
                            <span
                              className={`font-semibold ${
                                item.isOff ? 'text-slate-500' : 'text-[#0B192C]'
                              }`}
                            >
                              {item.day}
                            </span>
                            {item.isOff ? (
                              <span className="px-2 py-0.5 rounded bg-red-50 text-[#E31E24] font-bold text-[11px] uppercase tracking-wider">
                                {item.hours}
                              </span>
                            ) : (
                              <span className="font-medium text-slate-700 tabular-nums">
                                {item.hours}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: MAP & LOCATION ("Find Us", Dark Navy Background #0B192C)
           ========================================================================= */}
        <section className="py-16 sm:py-20 lg:py-24 bg-[#0B192C] text-white border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Location Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24] mb-2">
                  <span>— OUR LOCATION</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
                  Find Us
                </h2>
              </div>

              {/* Right Side Facility Address Summary on Desktop */}
              <div className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-md bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <span className="text-white font-bold block">{COMPANY_DETAILS.legalName}</span>
                <span>{COMPANY_DETAILS.address.full}</span>
              </div>
            </div>

            {/* Interactive Location Map with Google Directions Action */}
            <LocationMap
              companyName={COMPANY_DETAILS.name}
              legalName={COMPANY_DETAILS.legalName}
              addressText={COMPANY_DETAILS.address.full}
              directionsUrl={googleMapsDirectionsUrl}
            />
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#E31E24] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
