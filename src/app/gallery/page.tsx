'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function GalleryRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/products');
  }, [router]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 text-center font-sans">
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/products" />
      </noscript>
      <div className="max-w-md bg-white rounded-2xl border border-slate-200 shadow-xs p-8 space-y-4">
        <div className="w-8 h-8 border-4 border-[#E31E24] border-t-transparent rounded-full animate-spin mx-auto" />
        <h1 className="text-lg font-bold text-[#0B192C]">
          Redirecting to Products Catalogue
        </h1>
        <p className="text-sm text-slate-600">
          Our product gallery is now unified with the complete Varad Engineering product catalogue.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-sm font-bold transition-colors"
        >
          Go to Products
        </Link>
      </div>
    </main>
  );
}
