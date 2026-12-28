'use client';

import React from 'react';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';

interface LocationMapProps {
  companyName: string;
  legalName: string;
  addressText: string;
  directionsUrl: string;
}

export default function LocationMap({
  companyName,
  legalName,
  addressText,
  directionsUrl
}: LocationMapProps) {
  const mapQuery = `${legalName}, ${addressText}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&z=16&t=m&hl=en&output=embed`;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950 flex flex-col">
      {/* Mobile-friendly top summary bar (stacks cleanly above map on small screens, floats top-left on sm+) */}
      <div className="sm:absolute sm:top-5 sm:left-5 z-30 sm:max-w-sm bg-[#040810]/95 backdrop-blur-md p-4 sm:p-5 sm:rounded-xl border-b sm:border border-slate-700/90 shadow-xl text-left">
        <div className="flex items-start gap-3 mb-2">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E31E24] text-white flex items-center justify-center flex-shrink-0 shadow-md">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-sans leading-snug">
              {legalName}
            </h4>
            <span className="text-[11px] font-semibold text-[#E31E24] uppercase tracking-wider block mt-0.5">
              Factory Location
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed mb-3">{addressText}</p>
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span className="text-slate-300 font-medium">
            Wadmukhwadi, Pune - 412105
          </span>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#E31E24] font-semibold inline-flex items-center gap-1 transition-colors"
          >
            <span>Navigate</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Embedded Google Map querying verified factory address */}
      <div className="relative w-full h-[320px] sm:h-[460px] lg:h-[520px]">
        <iframe
          title={`${companyName} Factory Location Map`}
          src={googleMapsEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </div>

      {/* Directions CTA bar (stacks cleanly on mobile, floats bottom-right on sm+) */}
      <div className="p-3 sm:p-0 bg-[#040810] sm:bg-transparent border-t border-slate-800 sm:border-t-0 sm:absolute sm:bottom-5 sm:right-5 z-30">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#E31E24] hover:bg-[#C9181E] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-2xl transition-colors cursor-pointer"
        >
          <Navigation className="w-4 h-4" />
          <span>Get Directions in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
