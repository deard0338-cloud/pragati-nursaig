import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  RefreshCw,
  Rss,
  Search,
} from 'lucide-react';
import { FALLBACK_NOTICES } from '../data/fallbackContent';
import type { FeedStatus, NoticeItem } from '../types/site';

const CATEGORIES = ['All', 'ANM', 'GNM', 'Admissions', 'Examinations', 'General'] as const;

interface NoticeBoardSectionProps {
  compact?: boolean;
}

export function NoticeBoardSection({ compact = false }: NoticeBoardSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [notices, setNotices] = useState<NoticeItem[]>(FALLBACK_NOTICES);
  const [feedStatus, setFeedStatus] = useState<FeedStatus | null>(null);
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);

  const filterLocalFallback = useCallback((selectedCategory: string, searchQ: string) => {
    let list = [...FALLBACK_NOTICES];
    if (selectedCategory !== 'All') {
      list = list.filter((n) => n.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    const q = searchQ.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.source_name.toLowerCase().includes(q)
      );
    }
    return list;
  }, []);

  const fetchNotices = useCallback(
    async (selectedCategory: string, searchQ: string) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== 'All') params.set('category', selectedCategory);
        if (searchQ.trim()) params.set('q', searchQ.trim());
        const res = await fetch(`/api/notices?${params.toString()}`, { signal: controller.signal });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Notice API returned non-JSON response');
        }
        const data = await res.json();
        setNotices(Array.isArray(data.notices) ? data.notices : filterLocalFallback(selectedCategory, searchQ));
        setFeedStatus(data.feedStatus || null);
      } catch {
        setNotices(filterLocalFallback(selectedCategory, searchQ));
        setFeedStatus({
          configuredFeeds: 0,
          lastSyncedAt: null,
          lastError: null,
        });
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    },
    [filterLocalFallback]
  );

  useEffect(() => {
    setActiveIndex(0);
    if (!query.trim()) {
      fetchNotices(category, query);
      return;
    }
    const timer = setTimeout(() => {
      fetchNotices(category, query);
    }, 180);
    return () => clearTimeout(timer);
  }, [category, query, fetchNotices]);

  const handleRefreshFeeds = async () => {
    setSyncing(true);
    try {
      await fetch('/api/notices/refresh', { method: 'POST' });
      await fetchNotices(category, query);
    } finally {
      setSyncing(false);
    }
  };

  const displayedNotices = compact ? notices.slice(0, 6) : notices;

  // Auto-cycle active notice highlight indicator
  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion || displayedNotices.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % displayedNotices.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, isHovered, prefersReducedMotion, displayedNotices.length]);

  const stepNotice = (dir: -1 | 1) => {
    if (displayedNotices.length === 0) return;
    setActiveIndex((prev) => (prev + dir + displayedNotices.length) % displayedNotices.length);
  };

  return (
    <div
      className="space-y-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Live Auto-Scrolling Notice Ticker Strip */}
      {notices.length > 0 && (
        <div className="bg-[#233E70] text-white rounded-xl border border-[#172A4E] shadow-xs overflow-hidden flex items-center gap-2 p-2 sm:px-3 sm:py-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F15A0A] text-white text-[11px] font-bold uppercase tracking-wider shrink-0">
            <BellRing
              className={`w-3.5 h-3.5 ${!isPaused && !prefersReducedMotion ? 'animate-pulse' : ''}`}
              aria-hidden="true"
            />
            <span>Live Notices</span>
          </div>

          <div className="notice-marquee-wrapper relative flex-1 overflow-hidden">
            <div className={`notice-marquee-track items-center gap-8 ${isPaused ? 'is-paused' : ''}`}>
              {notices.map((notice) => {
                const isExternalUrl = notice.source_url?.startsWith('http');
                const content = (
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-100 hover:text-[#F15A0A] transition-colors whitespace-nowrap">
                    <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-bold uppercase text-orange-200">
                      {notice.category}
                    </span>
                    <span>{notice.title}</span>
                    <span className="text-slate-400">({notice.published_at})</span>
                  </span>
                );
                return notice.source_url ? (
                  isExternalUrl ? (
                    <a
                      key={`ticker-a-${notice.id}`}
                      href={notice.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0"
                    >
                      {content}
                    </a>
                  ) : (
                    <Link key={`ticker-a-${notice.id}`} to={notice.source_url} className="shrink-0">
                      {content}
                    </Link>
                  )
                ) : (
                  <span key={`ticker-a-${notice.id}`} className="shrink-0">
                    {content}
                  </span>
                );
              })}

              {/* Duplicate set hidden from assistive technologies for seamless marquee loop */}
              <div className="flex items-center gap-8 shrink-0" aria-hidden="true">
                {notices.map((notice) => (
                  <span
                    key={`ticker-b-${notice.id}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-100 whitespace-nowrap"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-bold uppercase text-orange-200">
                      {notice.category}
                    </span>
                    <span>{notice.title}</span>
                    <span className="text-slate-400">({notice.published_at})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Accessible Pause/Play + Step Controls */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play auto-scroll' : 'Pause auto-scroll'}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors min-w-[34px] min-h-[34px] inline-flex items-center justify-center"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            {compact && displayedNotices.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepNotice(-1)}
                  aria-label="Previous notice"
                  className="hidden sm:inline-flex p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors min-w-[34px] min-h-[34px] items-center justify-center"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepNotice(1)}
                  aria-label="Next notice"
                  className="hidden sm:inline-flex p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors min-w-[34px] min-h-[34px] items-center justify-center"
                >
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter notices by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                category === cat
                  ? 'bg-[#233E70] text-white'
                  : 'bg-[#F5F8FC] text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!compact && (
            <search className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search notices"
                placeholder="Search notices..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white min-h-[40px]"
              />
            </search>
          )}

          <button
            type="button"
            onClick={handleRefreshFeeds}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-[#F5F8FC] text-xs font-semibold text-[#3159A5] min-h-[40px]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{syncing ? 'Syncing...' : 'Sync Sources'}</span>
          </button>
        </div>
      </div>

      {/* Honest Feed Sync Status Bar */}
      {feedStatus && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#F5F8FC] border border-slate-200 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <Rss className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
            {feedStatus.configuredFeeds > 0 ? (
              <span>
                Connected to <strong>{feedStatus.configuredFeeds}</strong> external nursing feed(s)
                {feedStatus.lastSyncedAt
                  ? ` · Last synced ${new Date(feedStatus.lastSyncedAt).toLocaleString()}`
                  : ''}
              </span>
            ) : (
              <span>
                Showing verified Pragati Nursing School notices (Institute Code: 0733).
              </span>
            )}
          </div>
          {feedStatus.lastError && (
            <span className="text-amber-800 font-medium">Feed warning: {feedStatus.lastError}</span>
          )}
        </div>
      )}

      {/* Loading / Empty / Animated Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-busy="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-52 rounded-xl bg-slate-100 animate-pulse border border-slate-200" />
          ))}
        </div>
      ) : displayedNotices.length === 0 ? (
        <div className="p-8 text-center rounded-xl bg-white border border-slate-200 text-slate-600">
          <p className="font-semibold text-[#233E70]">No notices matched your filter.</p>
          <p className="text-sm mt-1">Try selecting &ldquo;All&rdquo; or clearing your search query.</p>
        </div>
      ) : compact ? (
        <div
          ref={trackRef}
          className="notice-cards-wrapper relative overflow-hidden py-3 -mx-1 px-1"
        >
          <div className={`notice-cards-track gap-5 ${isPaused ? 'is-paused' : ''}`}>
            {displayedNotices.map((notice, idx) => {
              const isExternalUrl = notice.source_url?.startsWith('http');
              const isSpotlit = idx === activeIndex;
              return (
                <article
                  key={`card-a-${category}-${notice.id}`}
                  className={`relative w-[290px] sm:w-[340px] lg:w-[375px] shrink-0 bg-white rounded-xl border p-5 flex flex-col justify-between transition-all duration-300 ${
                    isSpotlit
                      ? 'border-[#F15A0A] shadow-md ring-2 ring-[#F15A0A]/15 -translate-y-1'
                      : 'border-slate-200 shadow-xs hover:shadow-md hover:border-[#3159A5]/50 hover:-translate-y-1'
                  }`}
                >
                  {isSpotlit && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-[#F15A0A]"
                    />
                  )}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                          notice.category === 'Admissions'
                            ? 'bg-[#F15A0A]/12 text-[#F15A0A]'
                            : 'bg-[#233E70]/10 text-[#233E70]'
                        }`}
                      >
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {notice.published_at}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-[#233E70] leading-snug">
                      {notice.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {notice.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-500 truncate">
                      Source: {notice.source_name}
                    </span>
                    {notice.source_url ? (
                      isExternalUrl ? (
                        <a
                          href={notice.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#3159A5] hover:text-[#F15A0A] shrink-0"
                        >
                          <span>Read Full Notice</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={notice.source_url}
                          className="inline-flex items-center gap-1 font-semibold text-[#3159A5] hover:text-[#F15A0A] shrink-0"
                        >
                          <span>Read Full Notice</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )
                    ) : null}
                  </div>
                </article>
              );
            })}

            {/* Seamless duplicate set for continuous right-to-left card conveyor (hidden when reduced motion) */}
            {!prefersReducedMotion && (
              <div className="flex gap-5 shrink-0 pr-5" aria-hidden="true">
                {displayedNotices.map((notice) => (
                  <div
                    key={`card-b-${category}-${notice.id}`}
                    className="relative w-[290px] sm:w-[340px] lg:w-[375px] shrink-0 bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                            notice.category === 'Admissions'
                              ? 'bg-[#F15A0A]/12 text-[#F15A0A]'
                              : 'bg-[#233E70]/10 text-[#233E70]'
                          }`}
                        >
                          {notice.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {notice.published_at}
                        </span>
                      </div>

                      <p className="font-bold text-base text-[#233E70] leading-snug">
                        {notice.title}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {notice.summary}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-500 truncate">
                        Source: {notice.source_name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#3159A5] shrink-0">
                        <span>Read Full Notice</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedNotices.map((notice, idx) => {
            const isExternalUrl = notice.source_url?.startsWith('http');
            return (
              <m.article
                key={`${category}-${notice.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0.9, y: 12 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
                className="relative bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#3159A5]/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                        notice.category === 'Admissions'
                          ? 'bg-[#F15A0A]/12 text-[#F15A0A]'
                          : 'bg-[#233E70]/10 text-[#233E70]'
                      }`}
                    >
                      {notice.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {notice.published_at}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#233E70] leading-snug">
                    {notice.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {notice.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-500 truncate">
                    Source: {notice.source_name}
                  </span>
                  {notice.source_url ? (
                    isExternalUrl ? (
                      <a
                        href={notice.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#3159A5] hover:text-[#F15A0A] shrink-0"
                      >
                        <span>Read Full Notice</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={notice.source_url}
                        className="inline-flex items-center gap-1 font-semibold text-[#3159A5] hover:text-[#F15A0A] shrink-0"
                      >
                        <span>Read Full Notice</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )
                  ) : null}
                </div>
              </m.article>
            );
          })}
        </div>
      )}

      {compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {displayedNotices.length > 1 && (
            <div className="flex items-center gap-1.5" role="group" aria-label="Notice highlight indicator">
              {displayedNotices.map((n, idx) => (
                <button
                  key={`dot-${n.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Highlight notice ${idx + 1}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? 'w-6 bg-[#F15A0A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          )}

          <Link
            to="/notices"
            className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#233E70] hover:bg-[#172A4E] text-white text-sm font-semibold transition-colors"
          >
            <span>View All Notices</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
