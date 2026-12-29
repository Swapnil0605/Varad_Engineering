'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import VaradLogo from './VaradLogo';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import { COMPANY_DETAILS } from '@/data/products';

interface HeaderProps {
  onOpenEnquiry?: () => void;
  variant?: 'white' | 'transparent';
  activePage?: string;
}

export default function Header({ onOpenEnquiry, variant = 'white', activePage }: HeaderProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll & support Escape key when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleEnquiryAction = useCallback(() => {
    setMobileMenuOpen(false);
    if (onOpenEnquiry) {
      onOpenEnquiry();
      return;
    }
    const contactFormEl = document.getElementById('contact-form');
    if (contactFormEl) {
      contactFormEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    router.push('/contact#contact-form');
  }, [onOpenEnquiry, router]);

  // Clean unified site navigation (Gallery merged into Products)
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Contact Us', href: '/contact' }
  ];

  const isTransparent = variant === 'transparent' && !scrolled;

  return (
    <>
      {/* Header Container */}
      <header
        className={`w-full transition-all duration-300 ${
          variant === 'transparent'
            ? scrolled
              ? 'sticky top-0 z-40 bg-[#040810]/95 backdrop-blur-md border-b border-slate-800/80 py-3 sm:py-3.5 shadow-lg'
              : 'absolute top-0 left-0 right-0 z-40 bg-transparent border-b border-white/10 py-4 sm:py-5'
            : scrolled
              ? 'sticky top-0 z-40 bg-white shadow-sm border-b border-neutral-200/90 py-3 sm:py-3.5'
              : 'sticky top-0 z-40 bg-white border-b border-neutral-200/60 py-3.5 sm:py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left: Logo & Company Name */}
          <Link
            href="/"
            className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 focus:outline-none focus:ring-2 focus:ring-[#E31E24] rounded-lg p-0.5"
            aria-label="Varad Engineering Home"
          >
            <VaradLogo size="md" />
            <span
              className={`text-[13px] min-[360px]:text-sm sm:text-lg font-extrabold tracking-tight font-sans whitespace-nowrap truncate transition-colors ${
                isTransparent || (variant === 'transparent' && scrolled)
                  ? 'text-white'
                  : 'text-[#0f172a]'
              }`}
            >
              Varad Engineering
            </span>
          </Link>

          {/* Center / Navigation Links (md+ fits 768px cleanly without crowding) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4 lg:gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const isActive = activePage ? link.label === activePage : false;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm lg:text-[15px] xl:text-[16px] font-medium transition-colors py-1 relative whitespace-nowrap ${
                    isTransparent || (variant === 'transparent' && scrolled)
                      ? isActive
                        ? 'text-white font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#E31E24]'
                        : 'text-slate-200 hover:text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#E31E24] hover:after:w-full after:transition-all after:duration-200'
                      : isActive
                        ? 'text-[#E31E24] font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#E31E24]'
                        : 'text-neutral-800 hover:text-[#E31E24] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#E31E24] hover:after:w-full after:transition-all after:duration-200'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Phone Display */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              className={`inline-flex items-center gap-1.5 lg:gap-2 text-xs lg:text-[15px] font-semibold whitespace-nowrap transition-colors ${
                isTransparent || (variant === 'transparent' && scrolled)
                  ? 'text-slate-200 hover:text-white'
                  : 'text-neutral-800 hover:text-[#E31E24]'
              }`}
            >
              <Phone className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#E31E24] shrink-0" />
              <span>{COMPANY_DETAILS.displayPhone}</span>
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 md:hidden shrink-0">
            <button
              type="button"
              onClick={handleEnquiryAction}
              className="px-2.5 sm:px-3.5 py-2 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-[11px] sm:text-xs font-bold tracking-wide shadow-sm whitespace-nowrap cursor-pointer min-h-[36px]"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg transition-colors focus:outline-none cursor-pointer ${
                isTransparent || (variant === 'transparent' && scrolled)
                  ? 'text-white hover:bg-white/10'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100'
              }`}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Smooth Left-to-Right slide) */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Drawer Panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute top-0 bottom-0 left-0 w-[85%] max-w-sm bg-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl overflow-y-auto transition-transform duration-300 ease-out transform ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            {/* Header: Logo & Company Name */}
            <div className="flex items-center justify-between gap-2 pb-5 border-b border-neutral-200">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 min-w-0"
              >
                <VaradLogo size="sm" />
                <span className="text-base font-extrabold tracking-tight text-[#0f172a] font-sans whitespace-nowrap truncate">
                  Varad Engineering
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0"
                aria-label="Close Navigation Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 4 Clean Navigation Links */}
            <nav aria-label="Mobile links" className="mt-5 flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activePage ? link.label === activePage : false;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-3 rounded-lg text-[16px] font-medium transition-colors ${
                      isActive
                        ? 'bg-red-50 text-[#E31E24] font-semibold'
                        : 'text-neutral-800 hover:text-[#E31E24] hover:bg-neutral-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Phone & CTA */}
          <div className="pt-5 mt-6 border-t border-neutral-200 space-y-3">
            <a
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-neutral-100 text-neutral-800 font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-[#E31E24]" />
              <span>{COMPANY_DETAILS.displayPhone}</span>
            </a>
            <button
              type="button"
              onClick={handleEnquiryAction}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white font-bold text-[15px] shadow-md transition-colors cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
