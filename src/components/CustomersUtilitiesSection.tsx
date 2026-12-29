import React from 'react';
import Image from 'next/image';

interface OrganisationItem {
  name: string;
  logo: string;
  alt: string;
  width: number;
  height: number;
  sizeClass: string;
}

const ORGANISATIONS: OrganisationItem[] = [
  {
    name: 'Tata',
    logo: '/images/TATA.png',
    alt: 'Tata logo',
    width: 466,
    height: 429,
    sizeClass: 'h-[82px] sm:h-[114px] w-auto max-w-[140px] sm:max-w-[165px]',
  },
  {
    name: 'Adani',
    logo: '/images/Adani.png',
    alt: 'Adani logo',
    width: 427,
    height: 160,
    sizeClass: 'w-[155px] sm:w-[230px] h-auto max-h-[76px] sm:max-h-[104px]',
  },
  {
    name: 'MAHATRANSCO',
    logo: '/images/MAHATRANSCO.jpg',
    alt: 'MAHATRANSCO (Maharashtra State Electricity Transmission Co. Ltd.) logo',
    width: 671,
    height: 298,
    sizeClass: 'w-[165px] sm:w-[245px] h-auto max-h-[82px] sm:max-h-[114px]',
  },
  {
    name: 'MAHAVITARAN',
    logo: '/images/MAHAVITRAN.png',
    alt: 'MAHAVITARAN (Maharashtra State Electricity Distribution Co. Ltd.) logo',
    width: 520,
    height: 235,
    sizeClass: 'w-[165px] sm:w-[245px] h-auto max-h-[82px] sm:max-h-[114px]',
  },
];

function LogoTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="flex items-center gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
      aria-hidden={duplicate}
    >
      {ORGANISATIONS.map((org) => (
        <div
          key={`${org.name}-${duplicate ? 'dup' : 'primary'}`}
          className="w-[210px] sm:w-[295px] h-[126px] sm:h-[172px] shrink-0 bg-white rounded-2xl border border-slate-200/90 shadow-xs px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-center"
        >
          <Image
            src={org.logo}
            alt={duplicate ? '' : org.alt}
            width={org.width}
            height={org.height}
            className={`${org.sizeClass} object-contain select-none`}
          />
        </div>
      ))}
    </div>
  );
}

export default function CustomersUtilitiesSection() {
  return (
    <section
      id="customers-utilities"
      className="py-14 sm:py-16 lg:py-20 bg-[#f8fafc] text-neutral-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Supporting Description */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <span className="w-6 sm:w-8 h-[2px] bg-[#E31E24]" />
            <span>CUSTOMERS &amp; UTILITIES SERVED</span>
            <span className="w-6 sm:w-8 h-[2px] bg-[#E31E24]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#0B192C] leading-tight tracking-tight font-sans">
            Organisations &amp; Utilities Associated with Our Industry Work
          </h2>

          <p className="text-xs sm:text-sm lg:text-[15px] text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Varad Engineering serves the power transmission and distribution industry, supporting infrastructure requirements across utilities, contractors and engineering projects.
          </p>
        </div>

        {/* Continuous Horizontal Logo Slider */}
        <div className="relative logo-marquee-wrapper overflow-hidden py-2">
          {/* Subtle left/right fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#f8fafc] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#f8fafc] to-transparent z-10" />

          <div className="animate-logo-marquee">
            <LogoTrack />
            <LogoTrack duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
