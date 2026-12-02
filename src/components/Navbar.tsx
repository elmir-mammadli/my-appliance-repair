'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BRANCHES, NJ_BOOKING_ENABLED, NJ_PATH } from '@/lib/branches';
import { openBookingModal } from '@/lib/booking';
import { SERVICE_AREA_COUNT } from '@/lib/business';
import { NAV_LOCATIONS, NAV_SERVICES } from '@/lib/nav';
import AnnouncementBar from './AnnouncementBar';

type MenuId = 'services' | 'locations';

const CLOSE_DELAY_MS = 150;

function Badge({ label }: { label: string }) {
  return (
    <span className="-my-1 inline-flex items-center bg-[#ffb81c] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-950">
      {label}
    </span>
  );
}

function Chevron({ open, className = 'w-3.5 h-3.5' }: { open: boolean; className?: string }) {
  return (
    <svg
      className={`${className} transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const branchId = pathname.startsWith(NJ_PATH) ? 'nj' : 'ct';
  const branch = BRANCHES[branchId];
  const canBookOnline = branchId === 'ct' || NJ_BOOKING_ENABLED;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close any open menu when the route changes (back/forward included).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setIsMobileOpen(false);
  }

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      triggerRefs.current[openMenu]?.focus();
      setOpenMenu(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  // Hover only for real mouse pointers: on touch, pointerenter fires right before the
  // click, which would open the menu and then immediately toggle it shut.
  const hoverOpen = (id: MenuId) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelClose();
    setOpenMenu(id);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  };

  const closeAll = () => {
    setOpenMenu(null);
    setIsMobileOpen(false);
  };

  const plainLinks = branchId === 'nj' ? [
    { href: `${NJ_PATH}#services`, label: 'Services' },
    { href: `${NJ_PATH}#coverage`, label: 'Locations' },
    { href: `${NJ_PATH}#how-it-works`, label: 'How It Works' },
    { href: `${NJ_PATH}#faq`, label: 'FAQ' },
  ] : [
    { href: '/#why-us', label: 'Why Us' },
    { href: '/#testimonials', label: 'Reviews' },
    { href: '/#faq', label: 'FAQ' },
    { href: '/about', label: 'About' },
  ];
  const hasMenus = branchId === 'ct';

  const isServicesActive = pathname.startsWith('/services');
  const isLocationsActive = NAV_LOCATIONS.some((g) => g.items.some((i) => i.href === pathname));

  const triggerClass = (active: boolean, open: boolean) =>
    `flex items-center gap-1 font-medium transition-colors duration-200 cursor-pointer ${
      open || active ? 'text-blue-900' : 'text-slate-600 hover:text-blue-900'
    }`;

  const menuTrigger = (id: MenuId, label: string, active: boolean) => (
    <button
      ref={(el) => {
        triggerRefs.current[id] = el;
      }}
      type="button"
      onClick={(e) => {
        cancelClose();
        // A mouse has already opened the menu on hover, so its click must not toggle it
        // shut. Keyboard and touch clicks toggle.
        const fromMouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse';
        setOpenMenu(fromMouse || openMenu !== id ? id : null);
      }}
      aria-expanded={openMenu === id}
      aria-controls={`nav-menu-${id}`}
      className={triggerClass(active, openMenu === id)}
    >
      {label}
      <Chevron open={openMenu === id} />
    </button>
  );

  const panelClass = (id: MenuId) =>
    `absolute left-0 right-0 top-full bg-white border-t border-slate-200 border-b-4 border-b-blue-900 shadow-lg ${
      openMenu === id ? 'block' : 'hidden'
    }`;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'shadow-sm' : 'border-b border-slate-200'
      }`}
    >
      {branchId === 'ct' && <AnnouncementBar />}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
      >
        {/* Logo */}
        <Link href={branch.home} className="flex items-center group cursor-pointer">
          <Image
            src="/logo.svg"
            alt="My Appliance Repair LLC"
            width={160}
            height={53}
            className="h-11 w-auto transition-transform duration-200 group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5 text-sm" aria-label="Main navigation">
          {hasMenus && (
            <>
              <div onPointerEnter={hoverOpen('services')} onPointerLeave={hoverClose}>
                {menuTrigger('services', 'Services', isServicesActive)}
                <div id="nav-menu-services" className={panelClass('services')}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <ul className="grid grid-cols-3 gap-3">
                      {NAV_SERVICES.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={closeAll}
                            aria-current={pathname === s.href ? 'page' : undefined}
                            className="group flex h-full items-start gap-4 border border-slate-200 border-l-4 border-l-transparent p-4 transition-colors duration-200 hover:border-l-[#ffb81c] hover:bg-blue-50 aria-[current=page]:border-l-[#ffb81c]"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-50 text-blue-900 transition-colors duration-200 group-hover:bg-[#ffb81c] [&>svg]:h-6 [&>svg]:w-6">
                              {s.icon}
                            </span>
                            <span className="flex flex-col gap-1">
                              <span className="font-bold text-blue-900 font-[family-name:var(--font-lexend)]">
                                {s.label}
                              </span>
                              <span className="text-sm text-slate-500">{s.description}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="group inline-flex items-center gap-1.5 font-semibold text-blue-900 hover:text-blue-600"
                      >
                        All services
                        <ArrowRight />
                      </Link>
                      <Link
                        href="/#emergency"
                        onClick={closeAll}
                        className="group inline-flex items-center gap-1.5 font-semibold text-blue-900 hover:text-blue-600"
                      >
                        Evening emergency line
                        <ArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div onPointerEnter={hoverOpen('locations')} onPointerLeave={hoverClose}>
                {menuTrigger('locations', 'Locations', isLocationsActive)}
                <div id="nav-menu-locations" className={panelClass('locations')}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-[4fr_2fr] gap-10">
                      {NAV_LOCATIONS.map((group) => {
                        const cols = group.items.length > 16 ? 4 : group.items.length > 6 ? 2 : 1;
                        return (
                          <div key={group.heading}>
                            <p className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                              {group.heading}
                              {group.badge && <Badge label={group.badge} />}
                            </p>
                            <ul
                              className={`grid gap-x-6 gap-y-1.5 ${
                                cols === 4 ? 'grid-cols-4' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {group.items.map((item) => (
                                <li key={item.label}>
                                  {item.href ? (
                                    <Link
                                      href={item.href}
                                      onClick={closeAll}
                                      aria-current={pathname === item.href ? 'page' : undefined}
                                      className="text-slate-700 hover:text-blue-900 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-blue-900"
                                    >
                                      {item.label}
                                    </Link>
                                  ) : (
                                    <span className="text-slate-500">{item.label}</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}

                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
                      <span className="text-slate-500">
                        Don&apos;t see your town? Call us, we may still cover it.
                      </span>
                      <Link
                        href="/#coverage"
                        onClick={closeAll}
                        className="group inline-flex items-center gap-1.5 font-semibold text-blue-900 hover:text-blue-600"
                      >
                        See all {SERVICE_AREA_COUNT} towns on the map
                        <ArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {plainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-slate-600 hover:text-blue-900 transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden xl:flex items-center gap-4">
          <a
            href={`tel:${branch.telephone}`}
            className="flex items-center gap-2 text-blue-900 hover:text-blue-600 font-semibold text-sm mr-1 transition-colors duration-200 cursor-pointer"
            aria-label="Call us now"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            {branch.phone}
          </a>
          {canBookOnline && (
            <button
              onClick={() => openBookingModal({ branchId })}
              className="flex items-center gap-2 bg-[#ffb81c] hover:bg-[#e6a619] text-gray-900 font-bold px-5 py-2.5 transition-all duration-100 cursor-pointer shadow-[4px_4px_0_#172554] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#172554] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              Book a Repair
            </button>
          )}
        </div>

        {/* Mobile Phone Link + Hamburger */}
        <div className="xl:hidden flex items-center gap-3">
          <a
            href={`tel:${branch.telephone}`}
            className="flex items-center gap-1.5 bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm px-3 py-1.5 transition-colors duration-200 cursor-pointer"
            aria-label={`Call ${branch.phone}`}
          >
            <svg
              className="w-4 h-4 text-[#ffb81c]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            {branch.phone}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 text-blue-900 hover:bg-blue-50 transition-colors duration-200 cursor-pointer"
            aria-expanded={isMobileOpen}
            aria-label="Toggle mobile menu"
          >
            {isMobileOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        inert={!isMobileOpen}
        aria-hidden={!isMobileOpen}
        className={`xl:hidden bg-white border-t border-blue-100 overflow-hidden transition-all duration-300 ${
          isMobileOpen ? 'max-h-[calc(100dvh-7rem)] overflow-y-auto opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-3" aria-label="Mobile navigation">
          {hasMenus && (
            <>
              <MobileSection
                id="services"
                label="Services"
                open={mobileSection === 'services'}
                onToggle={() => setMobileSection(mobileSection === 'services' ? null : 'services')}
              >
                <ul className="flex flex-col pb-2">
                  {NAV_SERVICES.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        onClick={closeAll}
                        className="flex items-center gap-3 py-2 pl-3 text-slate-700 hover:text-blue-900"
                      >
                        <span className="text-blue-900 [&>svg]:h-5 [&>svg]:w-5">{s.icon}</span>
                        {s.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/services" onClick={closeAll} className="block py-2 pl-3 font-semibold text-blue-900">
                      All services →
                    </Link>
                  </li>
                </ul>
              </MobileSection>

              <MobileSection
                id="locations"
                label="Locations"
                open={mobileSection?.startsWith('locations') ?? false}
                onToggle={() =>
                  setMobileSection(mobileSection?.startsWith('locations') ? null : 'locations')
                }
              >
                <div className="flex flex-col pb-2 pl-3">
                  {NAV_LOCATIONS.map((group) => {
                    const key = `locations:${group.heading}`;
                    const open = mobileSection === key;
                    return (
                      <div key={group.heading} className="border-b border-blue-50 last:border-0">
                        <button
                          type="button"
                          onClick={() => setMobileSection(open ? 'locations' : key)}
                          aria-expanded={open}
                          className="flex w-full items-center justify-between py-2 text-left font-semibold text-slate-700"
                        >
                          <span className="flex items-center gap-2">
                            {group.heading}
                            {group.badge && <Badge label={group.badge} />}
                          </span>
                          <Chevron open={open} />
                        </button>
                        {open && (
                          <ul className="grid grid-cols-2 gap-x-4 pb-3">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                {item.href ? (
                                  <Link
                                    href={item.href}
                                    onClick={closeAll}
                                    className="block py-1.5 text-sm text-slate-600 hover:text-blue-900"
                                  >
                                    {item.label}
                                  </Link>
                                ) : (
                                  <span className="block py-1.5 text-sm text-slate-500">{item.label}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                  <Link href="/#coverage" onClick={closeAll} className="block pt-2 font-semibold text-blue-900">
                    See all {SERVICE_AREA_COUNT} towns we serve →
                  </Link>
                </div>
              </MobileSection>
            </>
          )}

          {plainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="text-blue-900 font-medium py-2 hover:text-blue-600 transition-colors duration-200 cursor-pointer border-b border-blue-50 last:border-0"
            >
              {link.label}
            </a>
          ))}
          {canBookOnline && (
            <button
              onClick={() => {
                setIsMobileOpen(false);
                openBookingModal({ branchId });
              }}
              className="mt-2 flex items-center justify-center gap-2 bg-[#ffb81c] hover:bg-[#e6a619] text-gray-900 font-semibold px-5 py-3 transition-all duration-100 cursor-pointer w-full shadow-[4px_4px_0_#172554] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#172554] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              Book a Repair
            </button>
          )}
          <Link
            href="/#join-us"
            onClick={() => setIsMobileOpen(false)}
            className="flex items-center justify-center gap-2 border border-blue-200 text-blue-900 font-semibold px-5 py-3 transition-colors duration-200 cursor-pointer hover:bg-blue-50"
          >
            Join our team
          </Link>
        </nav>
      </div>
    </header>
  );
}

function MobileSection({
  id,
  label,
  open,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-blue-50">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`mobile-menu-${id}`}
        className="flex w-full items-center justify-between py-2 text-left font-medium text-blue-900 cursor-pointer"
      >
        {label}
        <Chevron open={open} className="w-4 h-4" />
      </button>
      <div id={`mobile-menu-${id}`} hidden={!open}>
        {children}
      </div>
    </div>
  );
}
