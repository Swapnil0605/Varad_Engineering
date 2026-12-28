import React from 'react';

const ORGANISATIONS = [
  'Tata',
  'Adani',
  'MAHATRANSCO',
  'MAHAVITARAN'
];

export default function CustomersUtilitiesSection() {
  return (
    <section
      id="customers-utilities"
      className="py-14 sm:py-16 lg:py-20 bg-[#f8fafc] text-neutral-900 border-t border-slate-200/80"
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

        {/* Four Evenly Spaced Text-Only Organisation Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ORGANISATIONS.map((name) => (
            <div
              key={name}
              className="bg-white rounded-xl border border-slate-200/90 shadow-2xs px-6 py-7 sm:py-8 flex items-center justify-center text-center"
            >
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0B192C] font-sans">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
