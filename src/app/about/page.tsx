'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  ShieldCheck,
  Target,
  Compass,
  Cog,
  Wrench,
  Layers,
  Headphones,
  Award,
  CheckCircle2,
  ArrowRight,
  Flame,
  Cpu,
  Settings,
  Zap,
  Sparkles,
  PackageCheck,
  BookOpen,
  FileText
} from 'lucide-react';

const MANUFACTURING_CAPABILITIES = [
  {
    step: '01',
    activity: 'Casting',
    equipment: 'Aluminium Casting Foundry',
    icon: Flame
  },
  {
    step: '02',
    activity: 'Precision Machining',
    equipment: 'CNC Turning Machines; VMC Machines',
    icon: Cpu
  },
  {
    step: '03',
    activity: 'Conventional Machining',
    equipment: 'Conventional Lathe Machines; Milling & Drilling Machines',
    icon: Settings
  },
  {
    step: '04',
    activity: 'Forming',
    equipment: 'Hydraulic Press',
    icon: Layers
  },
  {
    step: '05',
    activity: 'Welding',
    equipment: 'Aluminium TIG/MIG Welding',
    icon: Zap
  },
  {
    step: '06',
    activity: 'Finishing',
    equipment: 'Polishing & Finishing',
    icon: Sparkles
  },
  {
    step: '07',
    activity: 'Final Preparation',
    equipment: 'Assembly & Packing',
    icon: PackageCheck
  }
];

const CORE_STRENGTHS = [
  { label: 'Manufacturing experience since 2003', icon: Award },
  { label: 'Customised product development', icon: Wrench },
  { label: 'Precision manufacturing', icon: Cog },
  { label: 'Wide product range for 11 kV to 400 kV applications', icon: Layers },
  { label: 'Engineering solutions as per customer requirements', icon: Target },
  { label: 'Quality-focused manufacturing', icon: CheckCircle2 },
  { label: 'Reliable customer support', icon: Headphones }
];

const INDUSTRIES_SERVED = [
  'Power transmission utilities',
  'Power distribution companies',
  'Electrical substations and switchyards',
  'EPC contractors',
  'Electrical equipment manufacturers',
  'Industrial power infrastructure projects'
];

const TECHNICAL_REFERENCE_STANDARDS = [
  { category: 'Substation Clamps & Connectors', standards: 'IS 5561' },
  { category: 'Substation Hardware', standards: 'IS 2486' },
  { category: 'Transmission Line Hardware', standards: 'IS 2486, IS 2121, IEC 61284' },
  { category: 'Earthwire Hardware', standards: 'IS 2121 Part 3' },
  { category: 'Vibration Dampers', standards: 'IS 9708, IEC 61897' },
  { category: 'Hot-Dip Galvanizing', standards: 'IS 2629, IS 2633, IS 4759' }
];

export default function AboutPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  return (
    <main className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-[#E31E24] selection:text-white">
      {/* 1. Sticky Site Header */}
      <Header activePage="About Us" onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* =========================================================================
          SECTION 1: ABOUT US HERO (Previous Compact Dark Industrial Presentation)
         ========================================================================= */}
      <section className="relative w-full bg-[#040812] text-white overflow-hidden min-h-[48vh] sm:min-h-[50vh] lg:min-h-[52vh] max-h-[580px] flex flex-col justify-between">
        {/* Authentic Industrial Background Image */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <Image
            src="/images/slide-transmission.jpg"
            alt="Varad Engineering High-Voltage Power Transmission and Substation Infrastructure"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-45 mix-blend-luminosity scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050b17]/90 via-[#060e20]/75 to-[#040814]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#050b17]/50 to-[#040812]/90" />
        </div>

        {/* Centered Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 lg:pt-14 pb-2 sm:pb-3 text-center w-full my-auto">
          <div className="inline-flex flex-col items-center mb-2.5 sm:mb-3">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#E31E24]">
              ABOUT VARAD ENGINEERING
            </span>
            <span className="w-8 sm:w-10 h-[2px] bg-[#E31E24] mt-1.5 rounded-full" />
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-black uppercase tracking-tight text-white leading-[1.12] sm:leading-[1.14] font-sans drop-shadow-md">
            <span className="block">ENGINEERING</span>
            <span className="block">
              <span className="text-[#E31E24]">RELIABILITY</span> FOR
            </span>
            <span className="block">A STRONGER TOMORROW</span>
          </h1>

          <p className="mt-3 sm:mt-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Established in 2003, Varad Engineering is a Pune-based manufacturer specialising in electrical clamps, connectors, substation hardware, transmission line hardware and customised engineering products for 11 kV to 400 kV applications.
          </p>

          <div className="mt-4 sm:mt-5 flex flex-col items-center justify-center">
            <a
              href="#company-profile"
              className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors cursor-pointer group"
              aria-label="Scroll to explore Company Profile section"
            >
              <span>SCROLL TO EXPLORE</span>
              <span className="text-[#E31E24] font-bold group-hover:translate-y-0.5 transition-transform">↓</span>
            </a>
          </div>
        </div>

        {/* Organic Curved White Upward Transition into Next Section */}
        <div className="relative w-full z-10 overflow-hidden leading-none select-none pointer-events-none">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-10 lg:h-12 block text-white"
            aria-hidden="true"
          >
            <path
              d="M 0,0 L 0,60 L 1440,60 L 1440,38 L 460,38 C 390,38 370,0 300,0 L 0,0 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: COMPANY PROFILE (Previous Section 2 Light Studio Layout)
         ========================================================================= */}
      <section id="company-profile" className="py-14 sm:py-16 lg:py-20 bg-white text-neutral-900 relative overflow-hidden">
        {/* Subtle Background Power Transmission Watermark & Light Diagonal Bands */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
          <div className="absolute bottom-0 right-10 sm:right-1/4 w-full sm:w-[600px] lg:w-[750px] h-60 sm:h-72 lg:h-[320px] opacity-12 mix-blend-multiply">
            <Image
              src="/images/slide-transmission.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 750px"
              className="object-cover object-bottom grayscale contrast-125"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white" />
          </div>

          <div
            className="absolute top-0 right-0 w-[480px] h-full opacity-20 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, transparent 40%, rgba(226, 232, 240, 0.6) 40%, rgba(226, 232, 240, 0.6) 55%, transparent 55%, transparent 65%, rgba(241, 245, 249, 0.8) 65%, rgba(241, 245, 249, 0.8) 85%, transparent 85%)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 items-center min-h-[480px] lg:min-h-[500px]">
            {/* Left Column: Eyebrow, Heading & Approved Company Profile Copy */}
            <div className="lg:col-span-5 xl:col-span-5 space-y-6 lg:pr-2 relative z-10">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <span className="w-5 h-[2px] bg-[#E31E24] rounded-full" />
                <span className="text-slate-400 font-normal">01 /</span>
                <span className="text-[#E31E24]">COMPANY PROFILE</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-black text-[#0B132B] leading-[1.12] tracking-tight font-sans">
                Built on Engineering. <br />
                <span>Driven by <span className="text-[#E31E24]">Precision.</span></span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
                <p>
                  Established in 2003, Varad Engineering is a Pune-based manufacturer specialising in electrical clamps, connectors, substation hardware, transmission line hardware and customised engineering products for power transmission and distribution applications ranging from 11 kV to 400 kV.
                </p>
                <p>
                  As an MSETCL-approved vendor for Substation and Line Hardware, Clamps &amp; Connectors, we focus on precision manufacturing, quality products and customer-specific engineering solutions.
                </p>
              </div>

              {/* Approved Vendor Scope Strip styled to match previous section highlight row */}
              <div className="pt-3 border-t border-slate-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 text-[#E31E24]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-[13px] leading-snug">
                  <span className="font-bold text-[#0B132B] block">
                    MSETCL Approved Vendor
                  </span>
                  <span className="text-slate-600 block mt-0.5">
                    Approved Vendor for Substation and Line Hardware, Clamps &amp; Connectors.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Light Studio Product + Slanted Red Accent + 2003/23+ Stats */}
            <div className="lg:col-span-7 xl:col-span-7 relative flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4 z-10">
              <div className="relative flex-1 flex items-center justify-center w-full max-w-[460px] lg:max-w-[500px] h-[340px] sm:h-[380px] lg:h-[420px]">
                <div
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-3 sm:w-3.5 h-28 sm:h-36 bg-[#E31E24] shadow-sm rounded-xs z-10"
                  style={{
                    transform: 'translateY(-50%) skewX(-14deg)'
                  }}
                  aria-hidden="true"
                />

                <div className="relative w-full h-full pl-6 sm:pl-8 flex items-center justify-center">
                  <div className="relative w-full h-full drop-shadow-[0_20px_30px_rgba(15,23,42,0.14)] transition-transform duration-700 hover:scale-104">
                    <Image
                      src="/images/about/about-panel-1-connector.jpg"
                      alt="Varad Engineering Heavy Duty Bolted Electrical Connector Clamp"
                      fill
                      sizes="(max-width: 1024px) 90vw, 480px"
                      className="object-contain object-center"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex flex-row lg:flex-col justify-center lg:justify-center items-center lg:items-start gap-8 lg:gap-0 lg:space-y-6 lg:pl-6 xl:pl-8 lg:border-l lg:border-slate-200/80 shrink-0 text-left">
                <div>
                  <span className="block text-3xl sm:text-4xl lg:text-[42px] font-black text-[#E31E24] font-sans leading-none tracking-tight">
                    2003
                  </span>
                  <span className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest mt-1.5">
                    ESTABLISHED
                  </span>
                </div>

                <div className="hidden lg:block w-8 h-[1.5px] bg-slate-200" />
                <div className="block lg:hidden w-[1px] h-10 bg-slate-200" />

                <div>
                  <span className="block text-3xl sm:text-4xl lg:text-[42px] font-black text-[#E31E24] font-sans leading-none tracking-tight">
                    23+
                  </span>
                  <span className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest mt-1.5">
                    YEARS OF EXPERIENCE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: VISION & MISSION (Editorial Architecture Matching Previous UI)
         ========================================================================= */}
      <section id="vision-mission" className="py-16 lg:py-24 bg-[#f8fafc] text-neutral-900 relative overflow-hidden border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Editorial Section Header (Previous 02 / Eyebrow Format) */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl sm:text-4xl font-extralight text-neutral-300 tracking-tighter">02</span>
            <span className="text-xl text-[#E31E24] font-light">/</span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24]">
              VISION &amp; MISSION
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-[#0B132B] leading-[1.16] tracking-tight font-sans mb-10">
            Purpose &amp; <span className="text-[#E31E24]">Direction</span>
          </h2>

          {/* Balanced Architectural 2-Column Editorial Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Vision Block */}
            <article className="relative pl-6 sm:pl-7 py-6 pr-6 rounded-xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between">
              <div
                className="absolute left-0 top-6 bottom-6 w-1 bg-[#E31E24] rounded-r-full"
                aria-hidden="true"
              />
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center flex-shrink-0">
                    <Compass className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0B132B] tracking-tight font-sans">
                    Vision
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
                  To become a trusted and leading manufacturer of electrical hardware for the power transmission and distribution industry.
                </p>
              </div>
            </article>

            {/* Mission Block */}
            <article className="relative pl-6 sm:pl-7 py-6 pr-6 rounded-xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between">
              <div
                className="absolute left-0 top-6 bottom-6 w-1 bg-[#0B132B] rounded-r-full"
                aria-hidden="true"
              />
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0B132B] flex items-center justify-center flex-shrink-0">
                    <Target className="w-4.5 h-4.5 text-[#E31E24]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0B132B] tracking-tight font-sans">
                    Mission
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
                  To deliver reliable and high-quality engineering products through advanced manufacturing, technical expertise, continuous improvement and customer satisfaction.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: OUR MANUFACTURING CAPABILITIES
          Varad Explorer-Style Process Ledger + Framed Workshop Visual
         ========================================================================= */}
      <section id="capabilities" className="py-16 lg:py-24 bg-white text-neutral-900 relative overflow-hidden border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* Left Column: Editorial Heading + Description + Slanted Hardware Workshop Visual (~42%) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-extralight text-neutral-300 tracking-tighter">03</span>
                <span className="text-xl text-[#E31E24] font-light">/</span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24]">
                  MANUFACTURING FACILITIES
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-[#0B132B] leading-[1.15] tracking-tight font-sans">
                Our Manufacturing <br />
                <span className="text-[#E31E24]">Capabilities</span>
              </h2>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal max-w-md">
                Our manufacturing capabilities combine established processes and specialised equipment to support the production of electrical clamps, connectors, substation hardware and transmission line hardware.
              </p>

              {/* Framed Owner Workshop Asset (Reusing Varad Hardware Workbench Photo) */}
              <div className="pt-2">
                <div className="relative max-w-[420px] aspect-[16/10]">
                  <div
                    className="absolute -inset-2 pointer-events-none rounded-xl z-0"
                    style={{
                      border: '2px solid rgba(227, 30, 36, 0.4)',
                      clipPath: 'polygon(6% 0, 100% 0, 94% 100%, 0 100%)'
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className="relative w-full h-full overflow-hidden rounded-xl bg-neutral-100 shadow-lg border border-neutral-200 z-10"
                    style={{
                      clipPath: 'polygon(4% 0, 100% 0, 96% 100%, 0 100%)'
                    }}
                  >
                    <Image
                      src="/images/varad-plant.jpg"
                      alt="Varad Engineering Aluminium Clamps and Connector Assemblies"
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Unified 7-Stage Process & Equipment Specification Ledger (~58%) */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
                {/* Dark Header Strip matching Product Catalogue Sidebar */}
                <div className="bg-[#0B192C] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Cog className="w-4 h-4 text-[#E31E24] flex-shrink-0" />
                    <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                      Production Activities &amp; Equipment
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider hidden sm:inline">
                    07 Stages
                  </span>
                </div>

                {/* Clean Unified Rows (Casting -> Final Preparation) */}
                <div className="divide-y divide-slate-100">
                  {MANUFACTURING_CAPABILITIES.map((item, idx) => {
                    const IconComp = item.icon;
                    const isActive = activeStage === idx;
                    return (
                      <div
                        key={item.step}
                        onMouseEnter={() => setActiveStage(idx)}
                        onClick={() => setActiveStage(idx)}
                        className={`px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start sm:items-center transition-colors cursor-default ${
                          isActive
                            ? 'bg-red-50/40 border-l-4 border-[#E31E24]'
                            : 'bg-white border-l-4 border-transparent hover:bg-slate-50/70'
                        }`}
                      >
                        {/* Left: Number + Icon + Activity Heading */}
                        <div className="sm:col-span-5 flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-md font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 transition-colors ${
                              isActive
                                ? 'bg-[#E31E24] text-white'
                                : 'bg-slate-100 text-[#0B192C]'
                            }`}
                          >
                            {item.step}
                          </span>
                          <IconComp className="w-4 h-4 text-[#E31E24] flex-shrink-0" />
                          <h3 className="text-sm sm:text-[15px] font-bold text-[#0B192C] leading-snug">
                            {item.activity}
                          </h3>
                        </div>

                        {/* Right: Equipment / Process Specification */}
                        <div className="sm:col-span-7 pl-10 sm:pl-0 sm:border-l sm:border-slate-100 sm:pl-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Equipment / Process
                          </span>
                          <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug mt-0.5">
                            {item.equipment}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: OUR CORE STRENGTHS (Clean Architectural Ledger)
         ========================================================================= */}
      <section id="core-strengths" className="py-14 sm:py-16 lg:py-20 bg-[#f8fafc] text-neutral-900 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-extralight text-neutral-300 tracking-tighter">04</span>
                <span className="text-xl text-[#E31E24] font-light">/</span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24]">
                  CAPABILITY PILLARS
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#0B132B] leading-[1.15] tracking-tight font-sans">
                Our Core <span className="text-[#E31E24]">Strengths</span>
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal max-w-sm">
                Consistent manufacturing discipline and customer-focused engineering since 2003.
              </p>
            </div>

            <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-slate-100">
              {CORE_STRENGTHS.map((item, idx) => {
                const IconComp = item.icon;
                const isLastOdd = idx === CORE_STRENGTHS.length - 1 && CORE_STRENGTHS.length % 2 === 1;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3.5 px-5 py-4 border-b border-slate-100 ${
                      idx % 2 === 0 && !isLastOdd ? 'sm:border-r' : ''
                    } ${isLastOdd ? 'sm:col-span-2 border-b-0' : ''}`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center flex-shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#0B132B] leading-snug">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: INDUSTRIES WE SERVE (Previous Dark Navy Approach UI)
         ========================================================================= */}
      <section id="industries" className="py-16 lg:py-22 bg-[#060c18] text-white relative overflow-hidden border-t border-slate-800/80">
        {/* Subtle Background Watermark */}
        <div className="absolute inset-0 pointer-events-none select-none opacity-[0.05] mix-blend-screen overflow-hidden z-0">
          <Image
            src="/images/slide-substation.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center filter invert grayscale"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Header Row Matching Previous Our Approach Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 lg:mb-16 pb-6 border-b border-slate-800/70">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E31E24]">
                <span className="w-5 h-0.5 bg-[#E31E24]" />
                <span>05 / SECTOR APPLICATIONS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-white leading-[1.16] tracking-tight font-sans">
                Industries We Serve
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-lg">
                Supplying electrical clamps, connectors, substation hardware and transmission line hardware for 11 kV to 400 kV applications across utility and industrial networks.
              </p>
            </div>
          </div>

          {/* 6 Approved Industries in Previous Circular-Node & Connecting-Line Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 relative">
            {INDUSTRIES_SERVED.map((industry, idx) => {
              const isRowEnd = (idx + 1) % 3 === 0;
              return (
                <div key={industry} className="relative flex flex-col justify-between group">
                  <div>
                    {/* Top Row: Circular Red-Bordered Mono Number & Connecting Rule */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-full border-2 border-[#E31E24] bg-slate-900 text-white flex items-center justify-center font-bold font-mono text-sm group-hover:bg-[#E31E24] transition-colors shadow-xs">
                        {String(idx + 1).padStart(2, '0')}
                      </div>

                      {!isRowEnd && (
                        <div className="hidden lg:flex items-center text-slate-600 flex-1 pl-3">
                          <div className="w-full h-[1px] bg-slate-800" />
                          <ArrowRight className="w-4 h-4 ml-1 text-slate-600 flex-shrink-0" />
                        </div>
                      )}
                    </div>

                    {/* Industry Category Name */}
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug group-hover:text-[#E31E24] transition-colors">
                      {industry}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: QUALITY & TECHNICAL STANDARDS + PRODUCT TEST REPORTS
         ========================================================================= */}
      <section id="quality-standards" className="py-16 lg:py-24 bg-white text-neutral-900 border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Heading, Introductory Content & Reference Scope Note */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-extralight text-neutral-300 tracking-tighter">06</span>
                <span className="text-xl text-[#E31E24] font-light">/</span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E31E24]">
                  REFERENCE STANDARDS
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-[#0B132B] leading-[1.15] tracking-tight font-sans">
                Quality &amp; Technical <span className="text-[#E31E24]">Standards</span>
              </h2>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
                Varad Engineering follows applicable technical reference standards and customer specifications in the manufacturing of electrical hardware products. Standards are considered according to the relevant product category, engineering requirements and manufacturing process.
              </p>

              <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-slate-200 pl-3.5">
                Listed standards are technical reference standards applicable to the indicated product category or process only and do not imply blanket product approval or certification. Applicable edition details are confirmed against project specifications and drawings.
              </p>
            </div>

            {/* Right Column: Clean Reference Standards Table */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
                <div className="bg-[#0B192C] text-white px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <div className="sm:col-span-6 flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-[#E31E24] flex-shrink-0" />
                    <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                      Product / Process
                    </span>
                  </div>
                  <div className="sm:col-span-6 hidden sm:block sm:pl-4">
                    <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-slate-200">
                      Reference Standards
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {TECHNICAL_REFERENCE_STANDARDS.map((row) => (
                    <div
                      key={row.category}
                      className="px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-start sm:items-center hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="sm:col-span-6">
                        <span className="text-sm sm:text-[15px] font-bold text-[#0B192C] leading-snug block">
                          {row.category}
                        </span>
                      </div>
                      <div className="sm:col-span-6 sm:border-l sm:border-slate-100 sm:pl-4">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:hidden">
                          Reference Standards
                        </span>
                        <span className="text-xs sm:text-sm font-mono font-semibold text-slate-700 leading-snug block">
                          {row.standards}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Visually Distinct Yet Connected Test Reports Block */}
          <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/90 p-5 sm:p-7 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-8">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 text-[#E31E24] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] font-sans tracking-tight">
                  Product Test Reports
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Applicable product test reports are available upon request. Contact our team to enquire about reports relevant to your required products.
                </p>
              </div>
            </div>

            <div className="flex-shrink-0">
              <Link
                href="/contact?type=Test%20Reports&subject=Request%20for%20Product%20Test%20Reports#contact-form"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-sm font-bold tracking-wide transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span>Request Test Reports</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: CTA SECTION (Reuses Home CTA component)
         ========================================================================= */}
      <CTASection onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* =========================================================================
          SECTION 8: FOOTER (Reuses Home Footer component)
         ========================================================================= */}
      <Footer />

      {/* RFQ / Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </main>
  );
}
