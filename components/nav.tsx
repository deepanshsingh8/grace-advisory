"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LOGO, NAV, PRACTICES, SITE } from "@/lib/seo";
import { ArrowRight, ChevronDownIcon, MenuIcon, XIcon } from "@/components/icons";

/**
 * Site header.
 *
 *   Logo · Services ▾ · Pricing · Insights · About ▾ ········ phone · Book a consultation
 *
 * "Services" opens one panel that lists every practice and page, laid out
 * like a table of contents, instead of a dropdown per practice. That keeps
 * the bar short enough to fit from 1024px. Below that, a menu sheet.
 */

function useIsActive() {
  const pathname = usePathname();
  return useCallback(
    (href: string) => {
      const path = href.split("#")[0];
      if (path === "/") return pathname === "/";
      return pathname === path || pathname.startsWith(path + "/");
    },
    [pathname],
  );
}

/** Open/close state for a header disclosure: click, hover (with a short
 *  grace period), Escape, outside click, and route change all handled. */
function useDisclosure() {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const show = () => { cancel(); setOpen(true); };
  const hideSoon = () => { cancel(); timer.current = setTimeout(() => setOpen(false), 160); };

  useEffect(() => () => cancel(), []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return { open, setOpen, show, hideSoon };
}

export function Nav() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const isActive = useIsActive();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const services = useDisclosure();
  const about = useDisclosure();
  const headerRef = useRef<HTMLElement>(null);
  const servicesPanelId = useId();
  const aboutPanelId = useId();
  const servicesActive =
    isActive("/services") || PRACTICES.some((g) => isActive(g.href) || g.items.some((i) => isActive(i.href)));
  const aboutActive = NAV.ABOUT.some((i) => isActive(i.href));

  // Escape and outside click close any open panel.
  const closeServices = services.setOpen;
  const closeAbout = about.setOpen;
  const anyOpen = services.open || about.open;
  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { closeServices(false); closeAbout(false); }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) { closeServices(false); closeAbout(false); }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [anyOpen, closeServices, closeAbout]);

  // Lock page scroll while the mobile sheet is open.
  useEffect(() => {
    if (!sheetOpen) return;
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [sheetOpen]);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 bg-paper border-b border-rule">
        <div className="wrap">
          <div className="flex items-center justify-between gap-6 h-[76px]">
            <Link href="/" aria-label="Grace Advisory home" className="shrink-0 inline-flex items-center">
              <Image
                src={LOGO.src}
                alt={LOGO.alt}
                width={586}
                height={206}
                priority
                className="h-[48px] w-auto sm:h-[54px]"
              />
            </Link>

            {/* ── Primary nav (desktop) ─────────────────────────────── */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 mr-auto ml-6">
              <div onMouseEnter={services.show} onMouseLeave={services.hideSoon}>
                <button
                  type="button"
                  aria-expanded={services.open}
                  aria-controls={servicesPanelId}
                  onClick={() => { about.setOpen(false); services.setOpen(!services.open); }}
                  className={"nav-item" + (servicesActive ? " is-active" : "")}
                >
                  Services
                  <ChevronDownIcon className={"h-3.5 w-3.5 transition-transform duration-150 " + (services.open ? "rotate-180" : "")} />
                </button>
              </div>
              <NavLink href="/pricing" active={isActive("/pricing")}>Pricing</NavLink>
              <NavLink href="/blog" active={isActive("/blog")}>Insights</NavLink>
              <div className="relative" onMouseEnter={about.show} onMouseLeave={about.hideSoon}>
                <button
                  type="button"
                  aria-expanded={about.open}
                  aria-controls={aboutPanelId}
                  onClick={() => { services.setOpen(false); about.setOpen(!about.open); }}
                  className={"nav-item" + (aboutActive ? " is-active" : "")}
                >
                  About
                  <ChevronDownIcon className={"h-3.5 w-3.5 transition-transform duration-150 " + (about.open ? "rotate-180" : "")} />
                </button>
                <div
                  id={aboutPanelId}
                  inert={!about.open}
                  className={
                    "absolute left-0 top-full pt-2 transition-opacity duration-150 " +
                    (about.open ? "opacity-100" : "opacity-0 pointer-events-none")
                  }
                >
                  <ul className="min-w-[220px] bg-paper border border-rule py-2 shadow-[0_18px_40px_-24px_rgba(14,21,48,0.35)]">
                    {NAV.ABOUT.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          aria-current={isActive(i.href) ? "page" : undefined}
                          className="block px-4 py-2 text-[0.9375rem] text-ink hover:bg-paper-2 aria-[current=page]:font-medium"
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </nav>

            {/* ── Contact + CTA ─────────────────────────────────────── */}
            <div className="flex items-center gap-5">
              <a href={`tel:${SITE.phoneTel}`} className="hidden xl:inline t-meta text-ink-2 hover:text-ink whitespace-nowrap">
                {SITE.phone}
              </a>
              <span className="hidden lg:inline-flex">
                <Link
                  href="/contact"
                  className="btn btn-primary"
                  data-track="cta_click"
                  data-track-label="header_book_consultation"
                >
                  Book a consultation
                </Link>
              </span>
              <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={sheetOpen}
                onClick={() => setSheetOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 h-11 px-3 -mr-3 text-ink font-medium text-[0.9375rem]"
              >
                Menu
                <MenuIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Services panel (desktop) ───────────────────────────────── */}
        <div
          id={servicesPanelId}
          inert={!services.open}
          onMouseEnter={services.show}
          onMouseLeave={services.hideSoon}
          className={
            "hidden lg:block absolute inset-x-0 top-full bg-paper border-b border-rule shadow-[0_24px_48px_-32px_rgba(14,21,48,0.4)] " +
            "transition-opacity duration-150 " +
            (services.open ? "opacity-100" : "opacity-0 pointer-events-none")
          }
        >
          <div className="wrap py-9">
            <div className={"grid gap-10 " + (PRACTICES.length === 3 ? "grid-cols-[repeat(3,1fr)_15rem]" : "grid-cols-[repeat(2,1fr)_15rem]")}>
              {PRACTICES.map((g) => (
                <div key={g.href}>
                  <Link href={g.href} className="group inline-block">
                    <span className="font-serif text-[1.375rem] leading-tight text-ink group-hover:underline decoration-gold underline-offset-4">
                      {g.label}
                    </span>
                  </Link>
                  <p className="t-meta mt-1">{g.note}</p>
                  <ul className="mt-4 border-t border-rule">
                    {g.items.map((i) => (
                      <li key={i.href} className="border-b border-rule-soft">
                        <Link
                          href={i.href}
                          aria-current={isActive(i.href) ? "page" : undefined}
                          className="flex items-center justify-between gap-3 py-2.5 text-[0.9375rem] text-ink-2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:font-medium group"
                        >
                          {i.label}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="bg-paper-2 p-6 self-start">
                <p className="font-serif text-[1.25rem] leading-snug text-ink m-0">Not sure which you need?</p>
                <p className="t-meta mt-2 mb-4">
                  Tell us what your business does. We&rsquo;ll tell you which obligations apply.
                </p>
                <div className="flex flex-col items-start">
                  <Link href="/contact" className="btn-ghost">
                    Describe your situation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/services" className="btn-ghost">
                    All services
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          :global(.nav-item) {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            height: 44px;
            padding-inline: 0.8rem;
            font-family: var(--font-sans);
            font-weight: 500;
            font-size: 0.9375rem;
            color: var(--color-ink-2);
            white-space: nowrap;
            transition: color 150ms var(--ease-out-soft);
          }
          :global(.nav-item:hover),
          :global(.nav-item[aria-expanded="true"]) { color: var(--color-ink); }
          :global(.nav-item.is-active) { color: var(--color-ink); }
          :global(.nav-item.is-active::after) {
            content: "";
            position: absolute;
            left: 0.8rem;
            right: 0.8rem;
            bottom: 6px;
            height: 2px;
            background: var(--color-gold);
          }
        `}</style>
      </header>

      {/* Lives outside the sticky header so position:fixed is relative to the viewport. */}
      <MobileSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        returnFocusRef={menuButtonRef}
        isActive={isActive}
      />
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={"nav-item" + (active ? " is-active" : "")} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

/* ── Mobile sheet ─────────────────────────────────────────────────── */
function MobileSheet({
  open,
  onClose,
  returnFocusRef,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  isActive: (href: string) => boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close on navigation.
  useEffect(() => { onClose(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Escape to close, Tab focus trap, focus in on open, restore on close.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusable = () =>
      panel
        ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
            (el) => el.offsetParent !== null,
          )
        : [];
    focusable()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    const toRestore = returnFocusRef.current;
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      toRestore?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <div
      className={
        "lg:hidden fixed inset-0 z-[60] duration-200 " +
        // Opening: visible at once (only opacity animates), so focus can move
        // into the panel straight away. Closing: stay visible while it fades.
        (open ? "opacity-100 visible transition-opacity" : "opacity-0 invisible transition-[opacity,visibility]")
      }
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-ink/30"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={
          "absolute right-0 top-0 h-full w-[min(420px,92vw)] bg-paper border-l border-rule transition-transform duration-200 ease-[var(--ease-out-soft)] " +
          (open ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="h-full flex flex-col">
          <div className="h-[76px] px-6 border-b border-rule flex items-center justify-between">
            <span className="font-serif text-[1.25rem] text-ink">Menu</span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 h-11 px-3 -mr-3 text-ink font-medium text-[0.9375rem]"
            >
              Close
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Site" className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            {PRACTICES.map((g) => (
              <div key={g.href}>
                <Link href={g.href} className="font-serif text-[1.375rem] leading-tight text-ink">{g.label}</Link>
                <p className="t-meta mt-0.5">{g.note}</p>
                <ul className="mt-3 border-t border-rule">
                  {g.items.map((i) => (
                    <li key={i.href} className="border-b border-rule-soft">
                      <Link
                        href={i.href}
                        aria-current={isActive(i.href) ? "page" : undefined}
                        className="block py-3 text-[1rem] text-ink-2 aria-[current=page]:text-ink aria-[current=page]:font-medium"
                      >
                        {i.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="border-t border-rule">
              {[
                { label: "Pricing", href: "/pricing" },
                { label: "Insights", href: "/blog" },
                ...NAV.ABOUT,
                { label: "Contact", href: "/contact" },
              ].map((i) => (
                <li key={i.href} className="border-b border-rule-soft">
                  <Link
                    href={i.href}
                    aria-current={isActive(i.href) ? "page" : undefined}
                    className="block py-3 text-[1rem] text-ink aria-[current=page]:font-medium"
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-6 py-5 border-t border-rule space-y-3 bg-paper-2">
            <Link
              href="/contact"
              className="btn btn-primary w-full"
              data-track="cta_click"
              data-track-label="mobile_menu_book_consultation"
            >
              Book a consultation
            </Link>
            <a href={`tel:${SITE.phoneTel}`} className="block text-center t-meta text-ink-2 py-2">
              Or call {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
