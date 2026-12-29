'use client';

import React, { useState, useMemo, useCallback, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import ProductLightbox from '@/components/ProductLightbox';
import {
  PRODUCTS,
  Product,
  PRODUCT_CATEGORIES
} from '@/data/products';
import {
  LayoutGrid,
  ChevronRight,
  ArrowRight,
  PackageOpen,
  Layers,
  FileText,
  Search,
  X,
  ZoomIn,
  Images,
  Share2,
  Check
} from 'lucide-react';

function ProductCard({
  product,
  onInspect,
  onRequestQuotation
}: {
  product: Product;
  onInspect: (product: Product) => void;
  onRequestQuotation: (productName: string) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const viewCount = product.gallery && product.gallery.length > 1 ? product.gallery.length : 0;

  const handleCopyProductLink = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}/products?product=${encodeURIComponent(product.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <article className="group bg-white rounded-xl border border-slate-200/90 hover:border-[#E31E24]/70 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Clickable Product Photograph Viewport */}
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="relative w-full aspect-[4/3] cad-studio-stage cad-shine-sweep border-b border-slate-100 overflow-hidden flex items-center justify-center p-4 cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#E31E24]"
        aria-label={`Inspect ${product.name} image in full view`}
      >
        {product.image && !imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
            className="object-contain p-3 sm:p-4 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-400 gap-1.5">
            <PackageOpen className="w-8 h-8 text-slate-300" />
            <span className="text-[11px] font-medium text-slate-500">Image unavailable</span>
          </div>
        )}

        {/* Multi-view indicator when verified gallery images exist */}
        {viewCount > 1 && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/95 border border-slate-200/90 text-[10px] font-bold text-[#0B192C] shadow-2xs">
            <Images className="w-3 h-3 text-[#E31E24]" />
            <span>{viewCount} Views</span>
          </span>
        )}

        {/* Inspect affordance pill */}
        <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-semibold opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-xs">
          <ZoomIn className="w-3 h-3" />
          <span>View</span>
        </span>
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* Category Badge */}
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#E31E24]">
            <Layers className="w-3 h-3 flex-shrink-0" />
            <span className="line-clamp-1">{product.categoryLabel}</span>
          </div>

          {/* Product Name */}
          <h3 className="text-base sm:text-[17px] font-bold text-[#0B192C] leading-snug tracking-tight group-hover:text-[#E31E24] transition-colors">
            {product.name}
          </h3>

          {/* Verified Short Description */}
          {product.description && (
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2">
              {product.description}
            </p>
          )}

          {/* Concise Verified Specifications */}
          <dl className="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
            {product.material && (
              <div className="flex items-baseline justify-between gap-3">
                <dt className="font-semibold text-slate-500 flex-shrink-0">Material</dt>
                <dd className="text-[#0B192C] font-medium text-right truncate">{product.material}</dd>
              </div>
            )}
            {product.conductorRange && (
              <div className="flex items-baseline justify-between gap-3">
                <dt className="font-semibold text-slate-500 flex-shrink-0">Conductor</dt>
                <dd className="text-slate-700 font-medium text-right truncate" title={product.conductorRange}>
                  {product.conductorRange}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Product-Specific Actions */}
        <div className="pt-3 border-t border-slate-100 flex flex-col min-[360px]:flex-row items-stretch min-[360px]:items-center gap-2 mt-auto">
          <button
            type="button"
            onClick={() => onRequestQuotation(product.name)}
            className="flex-1 py-2.5 px-3.5 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-xs sm:text-[13px] font-bold tracking-wide shadow-xs hover:shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Request Quotation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="flex-1 min-[360px]:flex-initial py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B192C] text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
              aria-label={`Inspect ${product.name} details`}
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#E31E24]" />
              <span>Inspect</span>
            </button>

            <button
              type="button"
              onClick={handleCopyProductLink}
              className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#0B192C] transition-colors cursor-pointer flex items-center justify-center flex-shrink-0"
              aria-label={`Copy shareable link for ${product.name}`}
              title={copiedLink ? 'Link copied' : 'Copy shareable product link'}
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProductsExplorer() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialProductParam = searchParams.get('product');

  const initialCategory = useMemo(() => {
    if (initialProductParam) {
      const targetProd = PRODUCTS.find((p) => p.id === initialProductParam);
      if (targetProd) return targetProd.categoryId;
    }
    if (initialCategoryParam && PRODUCT_CATEGORIES.some((c) => c.id === initialCategoryParam)) {
      return initialCategoryParam;
    }
    return 'all';
  }, [initialCategoryParam, initialProductParam]);

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxProduct, setLightboxProduct] = useState<Product | null>(() => {
    if (!initialProductParam) return null;
    return PRODUCTS.find((p) => p.id === initialProductParam) || null;
  });

  // Sync URL ?category or ?product changes
  const [prevUrlKey, setPrevUrlKey] = useState(`${initialCategoryParam || ''}|${initialProductParam || ''}`);
  const currentUrlKey = `${initialCategoryParam || ''}|${initialProductParam || ''}`;
  if (currentUrlKey !== prevUrlKey) {
    setPrevUrlKey(currentUrlKey);
    if (initialProductParam) {
      const found = PRODUCTS.find((p) => p.id === initialProductParam) || null;
      setLightboxProduct(found);
      if (found) setSelectedCategoryId(found.categoryId);
    } else if (initialCategoryParam && PRODUCT_CATEGORIES.some((c) => c.id === initialCategoryParam)) {
      setSelectedCategoryId(initialCategoryParam);
    }
  }

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryProductName, setEnquiryProductName] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = useCallback((productName?: string) => {
    setEnquiryProductName(productName);
    setIsEnquiryOpen(true);
  }, []);

  const syncShareableUrl = useCallback((catId: string, prodId?: string | null) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (catId && catId !== 'all') params.set('category', catId);
    if (prodId) params.set('product', prodId);
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `/products?${qs}` : '/products');
  }, []);

  const handleCategoryChange = useCallback(
    (catId: string) => {
      setSelectedCategoryId(catId);
      syncShareableUrl(catId, lightboxProduct?.id ?? null);
    },
    [lightboxProduct, syncShareableUrl]
  );

  const handleOpenLightbox = useCallback(
    (product: Product) => {
      setLightboxProduct(product);
      syncShareableUrl(selectedCategoryId, product.id);
    },
    [selectedCategoryId, syncShareableUrl]
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxProduct(null);
    syncShareableUrl(selectedCategoryId, null);
  }, [selectedCategoryId, syncShareableUrl]);

  // Category counts (based on all 75 verified entries)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    for (const cat of PRODUCT_CATEGORIES) {
      counts[cat.id] = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
    }
    return counts;
  }, []);

  // Combined Category + Case-Insensitive Name Search Filtering
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategoryId === 'all' || p.categoryId === selectedCategoryId;
      if (!matchesCat) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q);
    });
  }, [selectedCategoryId, searchQuery]);

  const activeCategoryLabel = useMemo(() => {
    if (selectedCategoryId === 'all') return 'All Product Categories';
    return PRODUCT_CATEGORIES.find((c) => c.id === selectedCategoryId)?.label || 'Products';
  }, [selectedCategoryId]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxProduct) return -1;
    return filteredProducts.findIndex((p) => p.id === lightboxProduct.id);
  }, [lightboxProduct, filteredProducts]);

  const handlePrevLightbox = useCallback(() => {
    if (filteredProducts.length === 0) return;
    const prevIdx = lightboxIndex <= 0 ? filteredProducts.length - 1 : lightboxIndex - 1;
    handleOpenLightbox(filteredProducts[prevIdx]);
  }, [filteredProducts, lightboxIndex, handleOpenLightbox]);

  const handleNextLightbox = useCallback(() => {
    if (filteredProducts.length === 0) return;
    const nextIdx =
      lightboxIndex === -1 || lightboxIndex >= filteredProducts.length - 1 ? 0 : lightboxIndex + 1;
    handleOpenLightbox(filteredProducts[nextIdx]);
  }, [filteredProducts, lightboxIndex, handleOpenLightbox]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans selection:bg-[#E31E24] selection:text-white">
      <Header activePage="Products" onOpenEnquiry={() => handleOpenEnquiry()} />

      {/* Hero Section */}
      <section className="relative bg-[#0B192C] text-white py-10 sm:py-12 lg:py-14 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 pointer-events-none opacity-25">
          <Image
            src="/images/slide-substation.jpg"
            alt="High-voltage electrical substation"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/85 to-[#0B192C]/95" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <nav aria-label="Breadcrumb" className="mb-1">
              <ol className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-slate-300">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    HOME
                  </Link>
                </li>
                <li className="text-slate-500 font-normal select-none" aria-hidden="true">
                  &gt;
                </li>
                <li className="text-[#E31E24]" aria-current="page">
                  PRODUCTS
                </li>
              </ol>
            </nav>

            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-white leading-tight font-sans">
              Electrical Connectors, Clamps &amp; Hardware
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-xl">
              Browse all {PRODUCTS.length} Varad Engineering substation clamps, connectors, substation hardware, earthwire fittings and transmission line assemblies for 11 kV to 400 kV applications.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-900/70 border border-slate-700/80 rounded-lg px-3.5 py-2 self-start md:self-auto">
            <LayoutGrid className="w-4 h-4 text-[#E31E24]" />
            <span>{PRODUCTS.length} Products · {PRODUCT_CATEGORIES.length} Categories</span>
          </div>
        </div>
      </section>

      {/* Main Unified Catalogue Explorer */}
      <main className="flex-grow py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-8">
          {/* Category Filters & Search Controls */}
          <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search by Product Name */}
              <div className="relative flex-1 max-w-lg">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name (e.g. Palm Connector, Tension, BPI)..."
                  aria-label="Search products by name"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg bg-slate-50 border border-slate-200 text-[#0B192C] placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#E31E24] focus:ring-2 focus:ring-red-100 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear product search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Active Result Count */}
              <div className="flex items-center justify-between lg:justify-end gap-3 text-xs sm:text-sm text-slate-600">
                <span>
                  Showing <strong className="text-[#0B192C]">{filteredProducts.length}</strong> of{' '}
                  <strong className="text-[#0B192C]">{categoryCounts[selectedCategoryId]}</strong> in{' '}
                  <span className="font-semibold text-[#0B192C]">{activeCategoryLabel}</span>
                </span>
                {(selectedCategoryId !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      handleCategoryChange('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-bold text-[#E31E24] hover:underline cursor-pointer flex-shrink-0"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            </div>

            {/* Category Tabs (All + All 6 Retained Categories) */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all cursor-pointer border ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#0B192C]'
                }`}
              >
                <span>All Products</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    selectedCategoryId === 'all'
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {categoryCounts.all}
                </span>
              </button>

              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`max-w-full inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold text-left transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#E31E24] text-white border-[#E31E24] shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#0B192C]'
                    }`}
                  >
                    <span>{category.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                      }`}
                    >
                      {categoryCounts[category.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniform Product Card Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={handleOpenLightbox}
                  onRequestQuotation={handleOpenEnquiry}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs py-16 px-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <PackageOpen className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#0B192C]">No matching products found</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  No products matched <span className="font-semibold text-[#0B192C]">&ldquo;{searchQuery}&rdquo;</span> in{' '}
                  <span className="font-semibold text-[#0B192C]">{activeCategoryLabel}</span>.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-5 py-2.5 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
                {selectedCategoryId !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B192C] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Browse All {PRODUCTS.length} Products
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Dedicated Compact Product Test Reports Information & Enquiry Section */}
          <section
            aria-labelledby="product-test-reports-heading"
            className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 sm:p-7 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-8"
          >
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-100 text-[#E31E24] flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h2
                  id="product-test-reports-heading"
                  className="text-lg sm:text-xl font-bold text-[#0B192C] font-sans tracking-tight"
                >
                  Product Test Reports
                </h2>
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
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* High-Resolution Interactive Image Viewer / Lightbox */}
      <ProductLightbox
        product={lightboxProduct}
        onClose={handleCloseLightbox}
        onPrevProduct={handlePrevLightbox}
        onNextProduct={handleNextLightbox}
        currentIndex={lightboxIndex}
        totalProducts={filteredProducts.length}
        onRequestQuotation={(productName) => {
          handleCloseLightbox();
          handleOpenEnquiry(productName);
        }}
      />

      {/* Existing RFQ / Quotation Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        defaultProduct={enquiryProductName}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#E31E24] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsExplorer />
    </Suspense>
  );
}
