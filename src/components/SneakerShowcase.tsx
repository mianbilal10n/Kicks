import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, X } from 'lucide-react';
import { Product } from '../types';
import { SIZES } from '../data/products';
import { useTransparentShoes } from '../utils/removeBackground';
import { buildWhatsAppOrderUrl, formatPKR } from '../utils/commerce';

interface SneakerShowcaseProps {
  products: Product[];
  onAddToCart: (product: Product, size: string) => void;
  onOpenFullModal: (product: Product) => void;
}

/**
 * Interactive 3D-arc sneaker showcase inspired by kinetic footwear product wheels.
 * Features continuous drag-wheel physics with momentum/snap, curved parabolic arc depth,
 * and blur-dissolve transition into an inline size-selector & Add-to-Bag spotlight view.
 */
export const SneakerShowcase: React.FC<SneakerShowcaseProps> = ({
  products,
  onAddToCart,
  onOpenFullModal,
}) => {
  const showcaseItems = useMemo(
    () => products.filter((p) => p.isStudioCutout !== false),
    [products]
  );

  const transparentMap = useTransparentShoes(
    useMemo(() => showcaseItems.map((item) => item.image), [showcaseItems])
  );
  const getShoeSrc = (src: string) => transparentMap[src] ?? src;

  const total = showcaseItems.length;

  const [targetIndex, setTargetIndex] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isDetailMode, setIsDetailMode] = useState(false);
  const [isBlurTransition, setIsBlurTransition] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [bagState, setBagState] = useState<'idle' | 'loading' | 'added'>('idle');

  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartProgressRef = useRef(0);
  const hasDraggedRef = useRef(false);

  // Smooth spring/lerp animation loop for continuous wheel scrubbing
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const diff = targetRef.current - progressRef.current;
      if (Math.abs(diff) > 0.0008) {
        progressRef.current += diff * (isDraggingRef.current ? 0.35 : 0.14);
        setDisplayProgress(progressRef.current);
      } else if (progressRef.current !== targetRef.current) {
        progressRef.current = targetRef.current;
        setDisplayProgress(progressRef.current);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  if (total === 0) return null;

  const wrapIndex = (idx: number) => ((idx % total) + total) % total;
  const activeIndex = wrapIndex(Math.round(targetIndex));
  const activeProduct = showcaseItems[activeIndex] ?? showcaseItems[0];

  const stepTo = (nextRawIndex: number) => {
    targetRef.current = nextRawIndex;
    setTargetIndex(nextRawIndex);
  };

  const switchMode = (detail: boolean, sizeOverride?: string | null) => {
    setIsBlurTransition(true);
    window.setTimeout(() => {
      if (detail) {
        setSelectedSize(sizeOverride ?? null);
        setBagState('idle');
      }
      setIsDetailMode(detail);
      window.setTimeout(() => {
        setIsBlurTransition(false);
      }, 45);
    }, 210);
  };

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartProgressRef.current = targetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }
    const nextProgress = dragStartProgressRef.current - dx / 130;
    targetRef.current = nextProgress;
    setTargetIndex(Math.round(nextProgress));
  };

  const handleDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }
    // Snap smoothly to nearest sneaker on release
    const snapped = Math.round(targetRef.current);
    stepTo(snapped);
  };

  const handleAddToBag = () => {
    if (!selectedSize || bagState !== 'idle') return;
    setBagState('loading');
    window.setTimeout(() => {
      onAddToCart(activeProduct, selectedSize);
      setBagState('added');
      window.setTimeout(() => {
        setBagState('idle');
      }, 1300);
    }, 420);
  };

  // Compute continuous curved arc transform for any shoe at signed offset d
  const getContinuousArcProps = (d: number) => {
    const absD = Math.abs(d);
    // Wide horizontal spread along diagonal arc with generous space between cutouts
    const xPct = 43 + d * 28.5 - Math.max(0, d - 1) * 4.5;
    // Parabolic vertical rise from lower-left (d=-1) -> center (d=0) -> upper-right (d=1, 2)
    const yPct = 55 - d * 22 + d * d * 2.4;
    // Scale curve: focal center largest, neighbors gracefully scaled down
    const scale =
      d >= 0
        ? Math.max(0.32, 1.05 * Math.exp(-0.46 * d * d))
        : Math.max(0.32, 1.05 * Math.exp(-0.78 * d * d));

    const blurPx = absD < 0.25 ? 0 : Math.min(2.5, (absD - 0.25) * 1.15);

    let opacity = 1;
    if (d < -1.1) {
      opacity = Math.max(0, 1 - (-1.1 - d) * 2.2);
    } else if (d > 2.15) {
      opacity = Math.max(0, 1 - (d - 2.15) * 2.2);
    } else if (d > 1.35) {
      opacity = 1 - (d - 1.35) * 0.45;
    }

    const zIndex = Math.round(50 - absD * 12);

    return { xPct, yPct, scale, blurPx, opacity, zIndex };
  };

  // Continuous tick track offset for the wheel scrubber
  const tickStepPx = 10;
  const wheelOffsetPx = -((displayProgress * 4 * tickStepPx) % (tickStepPx * 4));
  const previewItem = showcaseItems[wrapIndex(activeIndex + 1)];

  return (
    <section aria-label="Interactive Sneaker Showcase" className="w-full">
      <div
        className="relative w-full overflow-hidden rounded-[24px] border border-black/[0.06] px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12"
        style={{
          background:
            'radial-gradient(ellipse at 54% 48%, #FFFFFF 0%, #F4F4F4 55%, #E7E7E7 100%)',
        }}
      >
        <div
          className="transition-all duration-300 ease-out"
          style={{
            opacity: isBlurTransition ? 0 : 1,
            filter: isBlurTransition ? 'blur(14px)' : 'blur(0px)',
            transform: isBlurTransition ? 'scale(0.985)' : 'scale(1)',
          }}
        >
          {!isDetailMode ? (
            /* ================= ARC WHEEL BROWSE MODE ================= */
            <div className="relative flex min-h-[430px] sm:min-h-[540px] lg:min-h-[610px] flex-col justify-between">
              {/* Top-Left Product Header */}
              <div className="relative z-20 max-w-[230px] sm:max-w-[300px]">
                <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.06em] text-[#8A8A8A] uppercase tabular-nums">
                  Shoe #{activeIndex + 1}
                </p>

                <h2 className="mt-1 text-[24px] sm:text-[34px] font-semibold uppercase leading-[1.03] tracking-[-0.025em] text-[#111111]">
                  {activeProduct.name}
                </h2>

                <p className="mt-1.5 text-[15px] sm:text-[17px] font-normal text-[#111111] tabular-nums">
                  {formatPKR(activeProduct.price)}
                </p>

                <button
                  type="button"
                  onClick={() => switchMode(true)}
                  className="group mt-2.5 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-[#555555] transition-colors hover:text-[#111111]"
                >
                  <span>View details</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Continuous Curved Arc Stage */}
              <div
                onPointerDown={handleDragStart}
                onPointerMove={handleDragMove}
                onPointerUp={handleDragEnd}
                onPointerCancel={handleDragEnd}
                className="relative mt-2 sm:-mt-2 h-[270px] sm:h-[360px] lg:h-[410px] w-full cursor-grab active:cursor-grabbing touch-pan-y select-none"
              >
                {showcaseItems.map((item, idx) => {
                  // Shortest signed cyclic distance from displayProgress
                  const baseProgress = wrapIndex(
                    Math.round(displayProgress)
                  );
                  const frac = displayProgress - Math.round(displayProgress);
                  let d = idx - baseProgress;
                  if (d > total / 2) d -= total;
                  if (d < -total / 2) d += total;
                  d -= frac;

                  // Only render items near the visible arc window [-1.6, 2.6]
                  if (d < -1.6 || d > 2.6) return null;

                  const { xPct, yPct, scale, blurPx, opacity, zIndex } =
                    getContinuousArcProps(d);
                  const isCenter = Math.abs(d) < 0.25;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (hasDraggedRef.current) return;
                        if (isCenter) {
                          switchMode(true);
                        } else {
                          stepTo(Math.round(targetRef.current + d));
                        }
                      }}
                      aria-label={
                        isCenter
                          ? `Inspect ${item.name}`
                          : `Select ${item.name}`
                      }
                      style={{
                        left: `${xPct}%`,
                        top: `${yPct}%`,
                        transform: `translate(-50%, -50%) scale(${scale})`,
                        filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                        opacity,
                        zIndex,
                      }}
                      className="absolute w-[142px] sm:w-[225px] lg:w-[285px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111]"
                    >
                      <img
                        src={getShoeSrc(item.image)}
                        alt={item.name}
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="pointer-events-none aspect-[4/3] w-full object-contain drop-shadow-[0_20px_22px_rgba(0,0,0,0.22)]"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Bottom Bar: Mini Preview Left + Drag Wheel Center + Size Grid Right */}
              <div className="relative z-20 flex items-end justify-between gap-4 pt-7 sm:pt-9">
                {/* Bottom-Left Mini Preview Box */}
                <div className="hidden md:flex md:w-[200px] items-center">
                  <button
                    type="button"
                    onClick={() => stepTo(targetRef.current + 1)}
                    aria-label={`Next drop: ${previewItem.name}`}
                    className="h-10 w-12 cursor-pointer overflow-hidden rounded-[8px] border border-black/15 bg-transparent p-1 transition-transform duration-150 hover:scale-105"
                  >
                    <img
                      src={getShoeSrc(previewItem.image)}
                      alt={previewItem.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                </div>

                {/* Center Tactile Capsule Scrub Wheel */}
                <div className="mx-auto flex flex-col items-center">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Drag wheel to browse sneakers"
                    aria-valuemin={1}
                    aria-valuemax={total}
                    aria-valuenow={activeIndex + 1}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') stepTo(targetRef.current + 1);
                      if (e.key === 'ArrowLeft') stepTo(targetRef.current - 1);
                    }}
                    onPointerDown={handleDragStart}
                    onPointerMove={handleDragMove}
                    onPointerUp={handleDragEnd}
                    onPointerCancel={handleDragEnd}
                    className="relative flex h-8 w-[220px] sm:w-[270px] cursor-ew-resize items-center justify-center overflow-hidden rounded-full border border-black/15 bg-[#EAEAEA]/95 shadow-[inset_0_1px_4px_rgba(0,0,0,0.12)] select-none focus-visible:outline-2 focus-visible:outline-[#111111]"
                  >
                    <div
                      className="flex items-center gap-[8.5px]"
                      style={{ transform: `translateX(${wheelOffsetPx}px)` }}
                    >
                      {Array.from({ length: 36 }, (_, tick) => {
                        const isMajor = tick % 4 === 0;
                        return (
                          <span
                            key={tick}
                            className={`block w-[1.25px] shrink-0 rounded-full ${
                              isMajor
                                ? 'h-3.5 bg-[#111111]/60'
                                : 'h-2 bg-[#111111]/25'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 bottom-1 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-[#111111]"
                    />
                  </div>
                  <span className="mt-1.5 text-[9.5px] font-semibold tracking-[0.16em] text-[#7A7A7A] uppercase">
                    Drag the wheel
                  </span>
                </div>

                {/* Bottom-Right Quick Size Grid (Desktop) */}
                <div className="hidden md:grid md:w-[200px] grid-cols-4 gap-1.5">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => switchMode(true, size)}
                      className="cursor-pointer rounded-[6px] border border-black/15 bg-white/75 py-1.5 text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
                    >
                      {size.replace('US ', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* ================= INLINE DETAIL FOCUS MODE ================= */
            <div className="relative flex min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] flex-col justify-between">
              {/* Top-Right Close Button */}
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => switchMode(false)}
                  aria-label="Close detail view"
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#555555] transition-colors hover:text-[#111111]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Split Spotlight: Large Shoe Left + Size/Bag Panel Right */}
              <div className="my-4 grid grid-cols-1 items-center gap-6 md:grid-cols-[1.25fr_1fr] lg:gap-12">
                {/* Left Spotlight Sneaker */}
                <div className="flex items-center justify-center py-2">
                  <img
                    src={getShoeSrc(activeProduct.image)}
                    alt={activeProduct.name}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full max-w-[460px] object-contain drop-shadow-[0_24px_26px_rgba(0,0,0,0.24)]"
                  />
                </div>

                {/* Right Purchase Controls */}
                <div className="flex flex-col">
                  <h2 className="text-[26px] sm:text-[38px] font-semibold uppercase leading-[1.03] tracking-[-0.025em] text-[#111111]">
                    {activeProduct.name}
                  </h2>

                  <p className="mt-1.5 text-[18px] sm:text-[20px] font-normal text-[#111111] tabular-nums">
                    {formatPKR(activeProduct.price)}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.08em] text-[#8A8A8A] uppercase">
                      <span>Shoe Size</span>
                      <span className="text-[#111111]">
                        {selectedSize ? selectedSize.replace('US ', '') : '—'}
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {SIZES.map((size) => {
                        const active = size === selectedSize;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`cursor-pointer rounded-[6px] border py-2.5 text-xs font-medium transition-all duration-150 ${
                              active
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-black/15 bg-white/75 text-[#111111] hover:border-[#111111] hover:bg-white'
                            }`}
                          >
                            {size.replace('US ', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Select a size -> Order Now pill CTA redirecting to WhatsApp */}
                  {!selectedSize ? (
                    <button
                      type="button"
                      disabled
                      className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#D4D4D4] py-3.5 text-[13px] font-medium text-[#555555]"
                    >
                      <span>Select a size</span>
                    </button>
                  ) : (
                    <a
                      href={buildWhatsAppOrderUrl(activeProduct, selectedSize)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-[13px] font-medium text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Order Now</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenFullModal(activeProduct)}
                    className="group mt-3 inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-medium text-[#555555] hover:text-[#111111]"
                  >
                    <span>View full details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Bottom Thumbnail Strip + Index Stepper */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {showcaseItems.slice(0, 5).map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          stepTo(idx);
                          setSelectedSize(null);
                          setBagState('idle');
                        }}
                        aria-label={`Switch to ${item.name}`}
                        className={`h-10 w-12 shrink-0 cursor-pointer overflow-hidden rounded-[8px] border bg-transparent p-1 transition-all ${
                          isCurrent
                            ? 'border-[#111111] shadow-sm'
                            : 'border-black/10 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={getShoeSrc(item.image)}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 py-1.5 text-[11px] font-medium text-[#111111] tabular-nums">
                  <button
                    type="button"
                    onClick={() => {
                      stepTo(targetRef.current - 1);
                      setSelectedSize(null);
                      setBagState('idle');
                    }}
                    aria-label="Previous sneaker"
                    className="cursor-pointer text-[#555555] hover:text-[#111111]"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                  <span>
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      stepTo(targetRef.current + 1);
                      setSelectedSize(null);
                      setBagState('idle');
                    }}
                    aria-label="Next sneaker"
                    className="cursor-pointer text-[#555555] hover:text-[#111111]"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
