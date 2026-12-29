'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ImageOff,
  Loader2,
  Share2,
  Check
} from 'lucide-react';

interface ProductLightboxProps {
  product: Product | null;
  initialImageIndex?: number;
  onClose: () => void;
  onPrevProduct: () => void;
  onNextProduct: () => void;
  currentIndex: number;
  totalProducts: number;
  onRequestQuotation: (productName: string) => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

export default function ProductLightbox({
  product,
  initialImageIndex = 0,
  onClose,
  onPrevProduct,
  onNextProduct,
  currentIndex,
  totalProducts,
  onRequestQuotation
}: ProductLightboxProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    if (product.gallery && product.gallery.length > 0) {
      return product.gallery;
    }
    return product.image ? [product.image] : [];
  }, [product]);

  const [activeImgIdx, setActiveImgIdx] = useState(initialImageIndex);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync image index & reset zoom/pan cleanly when product changes
  const [trackedProductId, setTrackedProductId] = useState(product?.id || null);
  const [trackedInitialIdx, setTrackedInitialIdx] = useState(initialImageIndex);
  if ((product?.id || null) !== trackedProductId || initialImageIndex !== trackedInitialIdx) {
    setTrackedProductId(product?.id || null);
    setTrackedInitialIdx(initialImageIndex);
    setActiveImgIdx(initialImageIndex);
    setScale(1);
    setPan({ x: 0, y: 0 });
    setImgLoaded(false);
    setImgError(false);
  }

  const activeSrc = galleryImages[activeImgIdx] || galleryImages[0] || '';

  const [trackedSrc, setTrackedSrc] = useState(activeSrc);
  if (activeSrc !== trackedSrc) {
    setTrackedSrc(activeSrc);
    setImgLoaded(false);
    setImgError(false);
  }

  const resetView = useCallback(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const clampPan = useCallback((nextX: number, nextY: number, nextScale: number) => {
    if (nextScale <= 1) return { x: 0, y: 0 };
    const el = viewportRef.current;
    const maxX = el ? (el.clientWidth * (nextScale - 1)) / 2 : 300;
    const maxY = el ? (el.clientHeight * (nextScale - 1)) / 2 : 300;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY))
    };
  }, []);

  const applyZoom = useCallback(
    (nextScale: number) => {
      const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, Number(nextScale.toFixed(2))));
      setScale(clamped);
      setPan((prev) => clampPan(prev.x, prev.y, clamped));
    },
    [clampPan]
  );

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && modalRef.current) {
        await modalRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on unsupported mobile browsers
    }
  }, []);

  // Keyboard navigation + body scroll lock while lightbox is open
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        onPrevProduct();
      } else if (e.key === 'ArrowRight') {
        onNextProduct();
      } else if (e.key === '+' || e.key === '=') {
        applyZoom(scale + 0.5);
      } else if (e.key === '-') {
        applyZoom(scale - 0.5);
      } else if (e.key === '0') {
        resetView();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [product, onClose, onPrevProduct, onNextProduct, applyZoom, scale, resetView]);

  // Pointer drag state for desktop panning
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    e.preventDefault();
    setIsInteracting(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPan(clampPan(dragRef.current.origX + dx, dragRef.current.origY + dy, scale));
  };

  const handleMouseUp = () => {
    dragRef.current.active = false;
    setIsInteracting(false);
  };

  // Touch pinch-to-zoom & single-finger pan
  const touchRef = useRef<{
    mode: 'none' | 'pan' | 'pinch';
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    startDist: number;
    startScale: number;
  }>({
    mode: 'none',
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    startDist: 0,
    startScale: 1
  });

  const getTouchDist = (t0: React.Touch, t1: React.Touch) => {
    const dx = t0.clientX - t1.clientX;
    const dy = t0.clientY - t1.clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      setIsInteracting(true);
      touchRef.current = {
        mode: 'pinch',
        startX: 0,
        startY: 0,
        origX: pan.x,
        origY: pan.y,
        startDist: getTouchDist(e.touches[0], e.touches[1]),
        startScale: scale
      };
    } else if (e.touches.length === 1 && scale > 1) {
      setIsInteracting(true);
      touchRef.current = {
        mode: 'pan',
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        origX: pan.x,
        origY: pan.y,
        startDist: 0,
        startScale: scale
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchRef.current.mode === 'pinch' && e.touches.length === 2 && touchRef.current.startDist > 0) {
      const dist = getTouchDist(e.touches[0], e.touches[1]);
      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, Number((touchRef.current.startScale * (dist / touchRef.current.startDist)).toFixed(2)))
      );
      setScale(nextScale);
      setPan(clampPan(pan.x, pan.y, nextScale));
    } else if (touchRef.current.mode === 'pan' && e.touches.length === 1 && scale > 1) {
      const dx = e.touches[0].clientX - touchRef.current.startX;
      const dy = e.touches[0].clientY - touchRef.current.startY;
      setPan(clampPan(touchRef.current.origX + dx, touchRef.current.origY + dy, scale));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length === 0) {
      touchRef.current.mode = 'none';
      setIsInteracting(false);
    } else if (e.touches.length === 1 && scale > 1) {
      setIsInteracting(true);
      touchRef.current = {
        mode: 'pan',
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        origX: pan.x,
        origY: pan.y,
        startDist: 0,
        startScale: scale
      };
    }
  };

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-slate-950/90 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-product-name"
    >
      <div
        ref={modalRef}
        className={`relative bg-white flex flex-col w-full shadow-2xl overflow-hidden ${
          isFullscreen
            ? 'h-full max-w-none rounded-none'
            : 'max-w-6xl max-h-[92dvh] sm:max-h-[94dvh] rounded-2xl border border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3 bg-[#0B192C] text-white border-b border-slate-800 flex-shrink-0">
          <div className="min-w-0 flex items-center gap-2 sm:gap-3 flex-1">
            {totalProducts > 0 && currentIndex >= 0 && (
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-200 flex-shrink-0">
                {currentIndex + 1} / {totalProducts}
              </span>
            )}
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E31E24] truncate">
                {product.categoryLabel}
              </span>
              <h2
                id="lightbox-product-name"
                className="text-xs sm:text-base font-bold text-white truncate"
              >
                {product.name}
              </h2>
            </div>
          </div>

          {/* Interactive Zoom, Fullscreen & Close Controls */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => applyZoom(scale - 0.5)}
              disabled={scale <= MIN_SCALE}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-800/90 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Zoom out"
              title="Zoom out (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <span className="text-[11px] sm:text-xs font-mono font-semibold text-slate-200 w-10 sm:w-12 text-center select-none">
              {Math.round(scale * 100)}%
            </span>

            <button
              type="button"
              onClick={() => applyZoom(scale + 0.5)}
              disabled={scale >= MAX_SCALE}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-800/90 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Zoom in"
              title="Zoom in (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            {scale > 1 && (
              <button
                type="button"
                onClick={resetView}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Reset zoom"
                title="Reset zoom (0)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={async () => {
                if (!product || typeof window === 'undefined') return;
                const url = `${window.location.origin}/products?product=${encodeURIComponent(product.id)}`;
                try {
                  await navigator.clipboard.writeText(url);
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 2000);
                } catch {
                  // Ignore clipboard restrictions
                }
              }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Copy shareable product link"
              title={copiedLink ? 'Link copied' : 'Copy shareable link'}
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
              title={isFullscreen ? 'Exit full screen' : 'Full screen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white flex items-center justify-center transition-colors cursor-pointer ml-0.5 sm:ml-1"
              aria-label="Close product viewer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Viewer & Details Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
          {/* Left: High-Res Zoom/Pan Canvas + Multi-View Strip */}
          <div className="lg:flex-1 flex flex-col min-h-0 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200">
            <div
              ref={viewportRef}
              onWheel={(e) => {
                if (e.deltaY < 0) applyZoom(scale + 0.25);
                else if (e.deltaY > 0) applyZoom(scale - 0.25);
              }}
              onDoubleClick={() => applyZoom(scale > 1 ? 1 : 2)}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              style={{ touchAction: 'none' }}
              className={`relative flex-1 h-[36dvh] min-h-[210px] max-h-[340px] sm:h-[44dvh] sm:max-h-[420px] lg:h-auto lg:min-h-[440px] lg:max-h-none cad-studio-stage flex items-center justify-center overflow-hidden select-none ${
                scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              }`}
            >
              {/* Loading state */}
              {!imgLoaded && !imgError && activeSrc && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <Loader2 className="w-7 h-7 animate-spin text-slate-400" />
                </div>
              )}

              {/* Error fallback or High-Res Image */}
              {imgError || !activeSrc ? (
                <div className="flex flex-col items-center justify-center gap-2 text-slate-500 p-6 text-center">
                  <ImageOff className="w-10 h-10 text-slate-300" />
                  <p className="text-sm font-semibold text-slate-700">Product image unavailable</p>
                  <p className="text-xs text-slate-500">Please contact our team for product visual details.</p>
                </div>
              ) : (
                <div
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
                    transition: isInteracting ? 'none' : 'transform 0.18s ease-out'
                  }}
                  className="relative w-full h-full max-h-full max-w-full flex items-center justify-center p-4 sm:p-6 pointer-events-none"
                >
                  <Image
                    src={activeSrc}
                    alt={product.name}
                    width={1600}
                    height={1200}
                    priority
                    draggable={false}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => {
                      setImgLoaded(true);
                      setImgError(true);
                    }}
                    className="max-h-full max-w-full w-auto h-auto object-contain"
                  />
                </div>
              )}

              {/* Prev / Next Product Controls */}
              {totalProducts > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPrevProduct();
                    }}
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#E31E24] text-slate-800 hover:text-white shadow-lg border border-slate-200 flex items-center justify-center transition-colors cursor-pointer z-20"
                    aria-label="Previous product"
                    title="Previous product (Left Arrow)"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNextProduct();
                    }}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#E31E24] text-slate-800 hover:text-white shadow-lg border border-slate-200 flex items-center justify-center transition-colors cursor-pointer z-20"
                    aria-label="Next product"
                    title="Next product (Right Arrow)"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </>
              )}

              {/* Touch/Zoom Hint */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/70 text-white text-[10px] sm:text-[11px] font-medium pointer-events-none whitespace-nowrap">
                {scale > 1 ? 'Drag to pan · Tap reset to exit zoom' : 'Pinch, scroll, or tap + to zoom'}
              </div>
            </div>

            {/* Multiple Views Thumbnail Strip (when verified alternate/gallery views exist) */}
            {galleryImages.length > 1 && (
              <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center gap-2 overflow-x-auto">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex-shrink-0 mr-1">
                  Views ({galleryImages.length}):
                </span>
                {galleryImages.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImgIdx(idx);
                      resetView();
                    }}
                    className={`relative w-14 h-11 rounded-md overflow-hidden border flex-shrink-0 bg-slate-50 cursor-pointer transition-all ${
                      idx === activeImgIdx
                        ? 'border-2 border-[#E31E24] ring-1 ring-[#E31E24]/30'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                    aria-label={`View ${idx + 1} of ${product.name}`}
                  >
                    <Image src={src} alt="" fill sizes="56px" className="object-contain p-0.5" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Technical Summary & Direct Request Quotation */}
          <div className="w-full lg:w-[340px] xl:w-[370px] flex-shrink-0 p-5 sm:p-6 bg-white flex flex-col justify-between gap-5 lg:overflow-y-auto">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] leading-snug">
                  {product.name}
                </h3>
                {product.description && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                    {product.description}
                  </p>
                )}
              </div>

              <div className="border-t border-b border-slate-100 py-3.5 space-y-2.5 text-xs sm:text-[13px]">
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-4 font-semibold text-[#0B192C]">Category</span>
                  <span className="col-span-8 text-slate-700">{product.categoryLabel}</span>
                </div>
                {product.material && (
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 font-semibold text-[#0B192C]">Material</span>
                    <span className="col-span-8 text-slate-700">{product.material}</span>
                  </div>
                )}
                {product.conductorRange && (
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 font-semibold text-[#0B192C]">Conductor</span>
                    <span className="col-span-8 text-slate-700 font-medium">{product.conductorRange}</span>
                  </div>
                )}
                {product.application && (
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 font-semibold text-[#0B192C]">Application</span>
                    <span className="col-span-8 text-slate-700">{product.application}</span>
                  </div>
                )}
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-4 font-semibold text-[#0B192C]">Testing</span>
                  <span className="col-span-8 text-slate-700">
                    Applicable product test reports are available upon request.
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestQuotation(product.name)}
              className="w-full py-3.5 px-5 rounded-lg bg-[#E31E24] hover:bg-[#C9181E] text-white text-sm font-bold tracking-wide shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
