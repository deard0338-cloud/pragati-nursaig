import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

interface HeroSlide {
  id: string;
  imageBase: string;
  alt: string;
  objectPosition: string;
  eyebrow: string;
  title: string;
  headline: string;
  subtitle: string;
  footnote: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-future',
    imageBase: '/images/gnm-clinical-training',
    alt: 'Indian nursing students checking patient vitals beside a hospital clinical training bed',
    objectPosition: 'object-center sm:object-[65%_25%]',
    eyebrow: 'NURSING EDUCATION · INSTITUTE CODE 0733',
    title: 'Pragati Nursing School',
    headline: 'Build your future in nursing.',
    subtitle: 'Explore A.N.M. and G.N.M. nursing education in Patoda, Beed.',
    footnote: 'Illustrative image; not an actual school photograph.',
  },
  {
    id: 'slide-anm',
    imageBase: '/images/anm-maternal-care',
    alt: 'Nursing trainees practicing maternal and newborn care in a nursing skills laboratory',
    objectPosition: 'object-center sm:object-[60%_22%]',
    eyebrow: 'AUXILIARY NURSE MIDWIFERY · 2 YEARS',
    title: 'Pragati Nursing School',
    headline: 'Maternal, child & community care.',
    subtitle: 'Gain essential nursing and midwifery skills for primary healthcare services.',
    footnote: 'Illustrative image; not an actual school photograph.',
  },
  {
    id: 'slide-gnm',
    imageBase: '/images/hero-nursing',
    alt: 'Nursing student in clinical uniform holding patient chart in a sunlit healthcare ward',
    objectPosition: 'object-top sm:object-[60%_15%]',
    eyebrow: 'GENERAL NURSING & MIDWIFERY · 3 YEARS',
    title: 'Pragati Nursing School',
    headline: 'Clinical ward & emergency readiness.',
    subtitle: 'Comprehensive nursing training with practical hospital and community focus.',
    footnote: 'Illustrative image; not an actual school photograph.',
  },
  {
    id: 'slide-lab',
    imageBase: '/images/nursing-skills-lab',
    alt: 'Modern nursing skills laboratory and medical study area',
    objectPosition: 'object-center',
    eyebrow: 'KRANTI NAGAR, PATODA · DIST. BEED',
    title: 'Pragati Nursing School',
    headline: 'Learn with confidence & care.',
    subtitle: 'Structured theory classrooms, nursing skills lab, and supportive admission guidance.',
    footnote: 'Illustrative image; not an actual school photograph.',
  },
];

const AUTO_SLIDE_MS = 5500;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));

  const markLoaded = useCallback((idx: number) => {
    setLoadedSlides((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      const nextIdx = (prev + 1) % HERO_SLIDES.length;
      markLoaded(nextIdx);
      return nextIdx;
    });
  }, [markLoaded]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      const prevIdx = (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      markLoaded(prevIdx);
      return prevIdx;
    });
  }, [markLoaded]);

  // Preload only the upcoming slide slightly before transition so initial load stays tiny
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % HERO_SLIDES.length;
    const timer = setTimeout(() => markLoaded(nextIdx), 1800);
    return () => clearTimeout(timer);
  }, [activeIndex, markLoaded]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(goNext, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goNext]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Pragati Nursing School highlights"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] overflow-hidden bg-[#132546] text-white flex flex-col justify-between border-b border-slate-800/40"
    >
      {/* Full-bleed background slides */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const shouldMount = loadedSlides.has(idx);
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {shouldMount && (
                <OptimizedImage
                  basePath={slide.imageBase}
                  alt={slide.alt}
                  sizes="100vw"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  width={1280}
                  height={720}
                  className={`w-full h-full object-cover ${slide.objectPosition} ${
                    !prefersReducedMotion && isActive
                      ? 'scale-105 transition-transform duration-[6000ms] ease-out'
                      : 'scale-100'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Deep Navy editorial gradient scrim for crisp left-side text contrast */}
        <div
          className="absolute inset-0 z-20"
          style={{
            background:
              'linear-gradient(95deg, rgba(16, 33, 66, 0.94) 0%, rgba(23, 42, 78, 0.84) 44%, rgba(35, 62, 112, 0.42) 76%, rgba(23, 42, 78, 0.32) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 z-20"
          style={{
            background: 'linear-gradient(to top, rgba(13, 27, 54, 0.72), transparent)',
          }}
        />
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-30 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
          <div className="max-w-2xl space-y-5" aria-live="off">
            <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
              <span className="inline-block w-0.5 h-3.5 bg-[#F15A0A]" aria-hidden="true" />
              <span>{activeSlide.eyebrow}</span>
            </p>

            <div className="space-y-2.5">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.1] tracking-tight">
                {activeSlide.title}
              </h1>
              <p className="font-editorial text-xl sm:text-2xl lg:text-[1.75rem] font-normal text-slate-100 leading-snug">
                {activeSlide.headline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-xl">
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-slate-100">
              <Link to="/courses/anm" className="hover:text-[#F15A0A] transition-colors">
                <strong className="font-bold text-white">ANM</strong> · 2 years · 12th Pass
              </Link>
              <span className="hidden sm:inline-block h-4 w-px bg-white/30" aria-hidden="true" />
              <Link to="/courses/gnm" className="hover:text-[#F15A0A] transition-colors">
                <strong className="font-bold text-white">GNM</strong> · 3 years · 12th Pass
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white font-semibold text-sm shadow-md transition-colors min-h-[46px]"
              >
                <span>Explore courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/45 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-xs transition-colors min-h-[46px]"
              >
                <span>Admission enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Footnote + Carousel Controls + Explore Scroll Cue */}
      <div className="relative z-30 w-full max-w-7xl mx-auto pl-5 pr-16 sm:px-8 lg:px-10 pb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[11px] text-slate-300/85">
          {activeSlide.footnote}
        </p>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-colors min-h-[34px]"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1.5" role="group" aria-label="Slide selector">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  markLoaded(idx);
                  setActiveIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1} of ${HERO_SLIDES.length}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-[#F15A0A]'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors min-w-[34px] min-h-[34px] inline-flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors min-w-[34px] min-h-[34px] inline-flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <a
          href="#about"
          className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-200 hover:text-[#F15A0A] transition-colors"
        >
          <span>EXPLORE</span>
          <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
