import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, MoreVertical, BookOpen } from 'lucide-react';

const SyllabusModal = lazy(() =>
  import('./SyllabusModal').then((m) => ({ default: m.SyllabusModal }))
);

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Notice Board', to: '/notices' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const moreMenuContainerRef = useRef<HTMLDivElement>(null);
  const moreTriggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer and three-dot menu on route change
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      setDrawerOpen(false);
    }
    setMoreMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Outside click and Escape key handling for three-dot menu
  useEffect(() => {
    if (!moreMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!moreMenuContainerRef.current?.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreMenuOpen(false);
        moreTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreMenuOpen]);

  const openSyllabusFromMenu = () => {
    setMoreMenuOpen(false);
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      setDrawerOpen(false);
    }
    setSyllabusModalOpen(true);
  };

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
    setDrawerOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    // Light dismiss when clicking outside the drawer sheet
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      {/* Top utility strip */}
      <div className="bg-[#233E70] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium tracking-wide text-slate-100">
            <span className="inline-block px-2 py-0.5 rounded bg-[#F15A0A] text-white font-semibold mr-2">
              Institute Code: 0733
            </span>
            A.N.M. (2 Years) &amp; G.N.M. (3 Years) Nursing Education — Kranti Nagar, Patoda, Dist. Beed
          </p>
          <div className="hidden md:flex items-center gap-4 text-slate-200">
            <a
              href="tel:+918856084808"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
              <span>8856084808</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 transition-all duration-200 ${scrolled ? 'h-16' : 'h-[72px]'}`}>
          {/* Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group rounded-lg focus-visible:outline-[#3159A5]"
          >
            <div className="w-10 h-10 rounded-lg bg-[#233E70] flex items-center justify-center shadow-sm group-hover:bg-[#172A4E] transition-colors relative overflow-hidden">
              <svg
                viewBox="0 0 36 36"
                className="w-6 h-6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 4L6 9.5V17.5C6 25 11.2 31.2 18 33C24.8 31.2 30 25 30 17.5V9.5L18 4Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                />
                <path
                  d="M18 11V24M11.5 17.5H24.5"
                  stroke="#F15A0A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-[#233E70] text-base sm:text-lg tracking-tight">
                Pragati Nursing School
              </span>
              <span className="block text-[11px] font-semibold tracking-wider uppercase text-[#3159A5]">
                A.N.M. / G.N.M. · Code: 0733
              </span>
            </div>
          </Link>

          {/* Desktop Single-Row Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 text-[13.5px] font-medium rounded-md whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#233E70] font-semibold bg-[#F5F8FC] after:content-[""] after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:bg-[#F15A0A] after:rounded-full'
                      : 'text-slate-700 hover:text-[#233E70] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions + Three-Dot Menu + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/admissions#enquiry-form"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Three-dot (⋮) Menu */}
            <div ref={moreMenuContainerRef} className="relative">
              <button
                ref={moreTriggerRef}
                type="button"
                id="header-more-menu-btn"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                aria-label="More menu"
                aria-haspopup="menu"
                aria-expanded={moreMenuOpen}
                aria-controls="header-more-menu"
                className={`inline-flex items-center justify-center rounded-lg border transition-colors min-w-[40px] min-h-[44px] ${
                  moreMenuOpen
                    ? 'bg-[#F5F8FC] border-[#3159A5] text-[#233E70]'
                    : 'border-slate-200 text-[#233E70] hover:bg-[#F5F8FC]'
                }`}
              >
                <MoreVertical className="w-5 h-5" aria-hidden="true" />
              </button>

              {moreMenuOpen && (
                <div
                  id="header-more-menu"
                  role="menu"
                  aria-labelledby="header-more-menu-btn"
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={openSyllabusFromMenu}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold text-[#233E70] hover:bg-[#F5F8FC] hover:text-[#F15A0A] transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#F15A0A] shrink-0" aria-hidden="true" />
                    <span>A.N.M. &amp; G.N.M. Syllabus</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-[#233E70] hover:bg-[#F5F8FC] font-medium text-sm min-h-[44px]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Native <dialog> Navigation Drawer for Tablet & Mobile */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClick={handleBackdropClick}
        onClose={() => setDrawerOpen(false)}
        className="nav-drawer-dialog"
      >
        <div className="w-[min(22rem,88vw)] h-[100svh] bg-white shadow-2xl flex flex-col border-r border-slate-200 overflow-y-auto">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#233E70] text-white">
            <div>
              <p className="font-bold text-base">Pragati Nursing School</p>
              <p className="text-xs text-slate-200">Institute Code: 0733</p>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-white hover:bg-white/10 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary" className="flex-1 p-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5F8FC] text-[#233E70] font-semibold border-l-4 border-[#F15A0A]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#233E70]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-100 space-y-2">
              <button
                type="button"
                onClick={openSyllabusFromMenu}
                className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#233E70] hover:bg-[#F5F8FC]"
              >
                A.N.M. &amp; G.N.M. Syllabus
              </button>
              <NavLink
                to="/results"
                className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Results &amp; Exams
              </NavLink>
              <NavLink
                to="/downloads"
                className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Downloads
              </NavLink>
            </div>
          </nav>

          <div className="p-4 border-t border-slate-100 bg-[#F5F8FC] space-y-3">
            <Link
              to="/admissions#enquiry-form"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white font-semibold text-sm"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <div className="text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#233E70]">Admission Helpline:</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="tel:+918856084808" className="text-[#3159A5] font-medium hover:underline">
                  8856084808
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
      {syllabusModalOpen && (
        <Suspense fallback={null}>
          <SyllabusModal
            open={syllabusModalOpen}
            onClose={() => setSyllabusModalOpen(false)}
          />
        </Suspense>
      )}
    </header>
  );
}
