"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Search,
  ArrowRight,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface NavDropdownItem {
  name: string;
  href: string;
  description?: string;
}

interface NavItem {
  name: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

const NAV_LINKS: NavItem[] = [
  {
    name: "Aspiring Parents",
    href: "/aspiring-parents",
    dropdown: [
      {
        name: "For Aspiring Parents",
        href: "/aspiring-parents",
        description: "Overview of donor gamete access in India",
      },
      {
        name: "Our Donors & Screening",
        href: "/aspiring-parents/our-donors",
        description: "4-stage medical, genetic & family health checks",
      },
      {
        name: "Assurance Programs",
        href: "/aspiring-parents/assurance-programs",
        description: "Safe sample storage & quality care",
      },
      {
        name: "Genetic Screening",
        href: "/aspiring-parents/genetic-screening",
        description: "Thalassemia HPLC & 550-band karyotyping",
      },
      {
        name: "Financing",
        href: "/aspiring-parents/financing",
        description: "Transparent banking & allocation fees",
      },
      {
        name: "Parent FAQs",
        href: "/aspiring-parents/faqs",
        description: "Common legal & clinical questions",
      },
      {
        name: "Request a Donor",
        href: "/donor-request",
        description: "Submit an official clinic requisition",
      },
    ],
  },
  {
    name: "Donors",
    href: "/for-donors",
    dropdown: [
      {
        name: "Donor Overview",
        href: "/for-donors",
        description: "Altruistic donation under ART Act 2021",
      },
      {
        name: "Become an Egg Donor",
        href: "/for-donors/become-an-egg-donor",
        description: "Eligibility, screening & medical care",
      },
      {
        name: "Become a Sperm Donor",
        href: "/for-donors/become-a-sperm-donor",
        description: "6-month safe storage & registration",
      },
      {
        name: "Egg Donor Registration",
        href: "/register/egg",
        description: "Start your egg donor application",
      },
      {
        name: "Sperm Donor Registration",
        href: "/register/sperm",
        description: "Start your sperm donor application",
      },
      {
        name: "How to Donate Eggs",
        href: "/for-donors/how-to-donate-eggs",
        description: "Step-by-step medical care timeline",
      },
      {
        name: "Insurance & Support",
        href: "/for-donors/donor-compensation",
        description: "Mandatory 12-month health insurance",
      },
      {
        name: "Donor Pre-Screening",
        href: "/inquiry",
        description: "Quick eligibility check & callback",
      },
      {
        name: "Donor FAQs",
        href: "/for-donors/faqs",
        description: "Answers for prospective donors",
      },
    ],
  },
  {
    name: "Clinics",
    href: "/clinics",
    dropdown: [
      {
        name: "For Partner Clinics",
        href: "/clinics",
        description: "Safe delivery & sample requests",
      },
      {
        name: "Become a Partner",
        href: "/clinics/become-partners",
        description: "Register your IVF center with Mediyaz",
      },
    ],
  },
  {
    name: "About",
    href: "/about",
    dropdown: [
      {
        name: "About Mediyaz ART Bank",
        href: "/about",
        description: "Our mission, standards & governance",
      },
      {
        name: "Patient & Donor Voices",
        href: "/testimonials",
        description: "Real stories from families & donors across India",
      },
    ],
  },
  {
    name: "Blog",
    href: "/blogs",
  },
  {
    name: "Contact",
    href: "/contacts",
  },
];

const Navbar = () => {
  const pathname = usePathname();
  // Menu state is scoped to the pathname it was opened on, so navigation closes menus
  // without a setState-in-effect cascade.
  const [dropdownState, setDropdownState] = useState<{ path: string; name: string } | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = dropdownState?.path === pathname ? dropdownState.name : null;
  const mobileMenuOpen = mobileMenuPath === pathname;

  const setMobileMenuOpen = useCallback(
    (open: boolean) => setMobileMenuPath(open ? pathname : null),
    [pathname]
  );

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const handleMouseEnter = (name: string) => {
    clearCloseTimeout();
    setDropdownState({ path: pathname, name });
  };

  const handleMouseLeave = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownState(null);
    }, 180);
  };

  const closeDropdownImmediately = useCallback(() => {
    clearCloseTimeout();
    setDropdownState(null);
  }, [clearCloseTimeout]);

  const handleDropdownClick = (name: string) => {
    clearCloseTimeout();
    setDropdownState((current) =>
      current?.path === pathname && current.name === name ? null : { path: pathname, name }
    );
  };

  const isNavItemActive = (item: NavItem) => {
    if (!pathname) return false;
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
    if (item.dropdown) {
      return item.dropdown.some(
        (sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`)
      );
    }
    return false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closeDropdownImmediately();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDropdownImmediately();
        setMobileMenuPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearCloseTimeout();
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [clearCloseTimeout, closeDropdownImmediately]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={navRef}
        className={`sticky top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#1d3840]/12 transition-shadow duration-200 ${
          scrolled ? "shadow-[0_10px_30px_-14px_rgba(22,45,52,0.16)]" : ""
        }`}
      >
        {/* Main Navigation Row */}
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 h-[76px] lg:h-[82px]"
        >
          {/* Brand Logo (Emblem Only) */}
          <Link
            href="/"
            onClick={() => {
              closeDropdownImmediately();
              setMobileMenuOpen(false);
            }}
            className="focus-ring shrink-0 flex items-center rounded-xl py-1"
            aria-label="Mediyaz ART Bank Home"
          >
            <Image
              src="/img/logo-mark.webp"
              alt="Mediyaz ART Bank"
              width={431}
              height={453}
              priority
              quality={100}
              sizes="(max-width: 640px) 52px, 64px"
              className="h-12 sm:h-[52px] lg:h-[56px] w-auto object-contain transition-transform duration-200 hover:scale-[1.04]"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const active = isNavItemActive(link);
              const isOpen = openDropdown === link.name;
              const isWideDropdown = link.dropdown && link.dropdown.length > 4;

              return (
                <div
                  key={link.name}
                  className="relative py-2"
                  onMouseEnter={() => {
                    if (link.dropdown) handleMouseEnter(link.name);
                  }}
                  onMouseLeave={() => {
                    if (link.dropdown) handleMouseLeave();
                  }}
                >
                  {link.dropdown ? (
                    <button
                      type="button"
                      onClick={() => handleDropdownClick(link.name)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`focus-ring relative rounded-xl px-3 xl:px-3.5 py-2.5 text-[14px] font-semibold transition-colors duration-150 cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                        isOpen
                          ? "bg-[#edf5f2] text-[#162d34]"
                          : active
                          ? "text-[#c53b2c] hover:bg-[#faf7f0]"
                          : "text-[#162d34] hover:bg-[#edf5f2]/75 hover:text-[#285b63]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-[#c53b2c]"
                            : active
                            ? "text-[#c53b2c]"
                            : "text-[#536c72]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeDropdownImmediately}
                      className={`focus-ring relative rounded-xl px-3 xl:px-3.5 py-2.5 text-[14px] font-semibold transition-colors duration-150 inline-flex items-center whitespace-nowrap ${
                        active
                          ? "text-[#c53b2c] hover:bg-[#faf7f0]"
                          : "text-[#162d34] hover:bg-[#edf5f2]/75 hover:text-[#285b63]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}

                  {/* Active Route Indicator */}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[#c53b2c]"
                      aria-hidden="true"
                    />
                  )}

                  {/* Animated Dropdown Panel */}
                  <AnimatePresence>
                    {link.dropdown && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        className="absolute left-0 top-full pt-2 z-50"
                        onMouseEnter={() => handleMouseEnter(link.name)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div
                          className={`bg-white p-2 rounded-2xl shadow-[0_22px_50px_-14px_rgba(22,45,52,0.22)] ring-1 ring-[#1d3840]/12 ${
                            isWideDropdown ? "w-[480px]" : "w-[290px]"
                          }`}
                        >
                          <div
                            className={
                              isWideDropdown
                                ? "grid grid-cols-2 gap-1"
                                : "flex flex-col gap-1"
                            }
                          >
                            {link.dropdown.map((item) => {
                              const subActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  onClick={closeDropdownImmediately}
                                  className={`focus-ring group/item flex flex-col justify-center px-3.5 py-2.5 rounded-xl transition-colors duration-150 ${
                                    subActive
                                      ? "bg-[#edf5f2] text-[#162d34]"
                                      : "hover:bg-[#faf7f0]"
                                  }`}
                                >
                                  <span
                                    className={`text-[13.5px] font-semibold transition-colors ${
                                      subActive
                                        ? "text-[#c53b2c]"
                                        : "text-[#162d34] group-hover/item:text-[#c53b2c]"
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                  {item.description && (
                                    <span className="text-[11.5px] text-[#536c72] mt-0.5 leading-snug line-clamp-1">
                                      {item.description}
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Action Buttons (Balanced Size, Clear Hierarchy) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/donors"
              onClick={closeDropdownImmediately}
              className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#1d3840]/20 bg-[#edf5f2]/70 hover:bg-[#dcebe5] hover:border-[#1d3840]/35 px-4 py-2.5 text-[13.5px] font-semibold text-[#162d34] transition-all duration-150 whitespace-nowrap"
            >
              <Search className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
              <span>Find a Donor</span>
            </Link>

            <Link
              href="/register"
              onClick={closeDropdownImmediately}
              className="focus-ring group/cta min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-150 whitespace-nowrap shadow-[0_2px_8px_-2px_rgba(197,59,44,0.45)] hover:shadow-[0_6px_16px_-4px_rgba(197,59,44,0.45)]"
            >
              <span>Become a Donor</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            {!mobileMenuOpen && (
              <Link
                href="/donors"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Find Donor</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl border border-[#1d3840]/18 bg-white text-[#162d34] hover:bg-[#faf7f0] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#c53b2c]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer Menu + Scrim */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden fixed inset-0 top-full bg-[#162d34]/40 backdrop-blur-[2px] z-40"
                aria-hidden="true"
              />
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="lg:hidden fixed inset-x-0 top-full bg-white border-t border-[#1d3840]/12 shadow-[0_24px_48px_-12px_rgba(22,45,52,0.25)] px-5 py-5 max-h-[82vh] overflow-y-auto z-50"
              >
                {/* Primary Mobile CTAs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pb-5 border-b border-[#1d3840]/12">
                  <Link
                    href="/donors"
                    onClick={() => setMobileMenuOpen(false)}
                    className="focus-ring min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#edf5f2] hover:bg-[#dcebe5] px-4 py-2.5 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    <Search className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    <span>Find a Donor</span>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="focus-ring min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Become a Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/inquiry"
                    onClick={() => setMobileMenuOpen(false)}
                    className="focus-ring min-h-[46px] inline-flex items-center justify-center rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    Donor Pre-Screening
                  </Link>
                </div>

                {/* Mobile Accordion Links */}
                <div className="flex flex-col mt-3 divide-y divide-[#1d3840]/10">
                  {NAV_LINKS.map((link) => {
                    const active = isNavItemActive(link);
                    const isOpen = openDropdown === link.name;
                    return (
                      <div key={link.name} className="py-1">
                        {link.dropdown ? (
                          <div>
                            <button
                              type="button"
                              onClick={() => handleDropdownClick(link.name)}
                              aria-expanded={isOpen}
                              className={`focus-ring min-h-[48px] flex w-full items-center justify-between py-2.5 text-[15px] font-semibold transition-colors cursor-pointer rounded-lg ${
                                active ? "text-[#c53b2c]" : "text-[#162d34] hover:text-[#c53b2c]"
                              }`}
                            >
                              <span>{link.name}</span>
                              <ChevronDown
                                className={`w-4 h-4 text-[#41595f] transition-transform duration-200 ${
                                  isOpen ? "rotate-180 text-[#c53b2c]" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                                  className="overflow-hidden"
                                >
                                  <div className="flex flex-col gap-0.5 pl-3.5 pb-3 border-l border-[#1d3840]/15 ml-1.5 mt-1">
                                    {link.dropdown.map((item) => {
                                      const subActive = pathname === item.href;
                                      return (
                                        <Link
                                          key={item.name}
                                          href={item.href}
                                          onClick={() => setMobileMenuOpen(false)}
                                          className={`focus-ring min-h-[42px] flex flex-col justify-center px-3 py-2 rounded-lg transition-colors ${
                                            subActive
                                              ? "bg-[#edf5f2] text-[#162d34]"
                                              : "text-[#41595f] hover:text-[#c53b2c] hover:bg-[#faf7f0]"
                                          }`}
                                        >
                                          <span className="text-sm font-medium">{item.name}</span>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`focus-ring min-h-[48px] flex items-center py-2.5 text-[15px] font-semibold transition-colors rounded-lg ${
                              active ? "text-[#c53b2c]" : "text-[#162d34] hover:text-[#c53b2c]"
                            }`}
                          >
                            {link.name}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Helpline Footer */}
                <div className="mt-4 pt-4 border-t border-[#1d3840]/12 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#536c72]">Support Helpline</span>
                  <a
                    href="tel:+919667780807"
                    className="focus-ring inline-flex items-center gap-1.5 text-sm font-bold text-[#162d34] hover:text-[#c53b2c] tabular-nums rounded-sm"
                  >
                    <Phone className="w-4 h-4 text-[#c53b2c]" aria-hidden="true" />
                    <span>+91 96677 80807</span>
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
};

export default Navbar;
