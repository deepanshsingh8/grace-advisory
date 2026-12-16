"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Small interaction primitives shared by the AU and NZ sites.
 * Styles live in app/globals.css under "High-craft interactions".
 */

/* ─── Toggle squash ──────────────────────────────────────────────────────
   A switch whose thumb stretches while pressed and squashes as it lands. */

export function SquashToggle({
  checked,
  onChange,
  label,
  className = "",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  className?: string;
}) {
  // The squash only plays after the first interaction — not on page load.
  const [touched, setTouched] = useState(false);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-touched={touched ? "" : undefined}
      onClick={() => { setTouched(true); onChange(!checked); }}
      className={"toggle " + className}
    >
      <span className="toggle-track" aria-hidden>
        <span className="toggle-thumb" />
      </span>
      {label}
    </button>
  );
}

/* ─── Hold to confirm ────────────────────────────────────────────────────
   The action only fires after the button is held for `duration` ms, with a
   fill that tracks the hold. Works with mouse, touch and keyboard (hold
   Space or Enter). A click from assistive technology — which cannot "hold" —
   confirms straight away. */

export function HoldToConfirm({
  onConfirm,
  label,
  doneLabel = "Done",
  duration = 900,
  className = "",
}: {
  onConfirm: () => void;
  label: string;
  doneLabel?: string;
  duration?: number;
  className?: string;
}) {
  const [phase, setPhase] = useState<"idle" | "holding" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastStart = useRef(0);

  const clear = () => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
  };
  useEffect(() => clear, []);

  const finish = useCallback(() => {
    clear();
    setPhase("done");
    onConfirm();
    timer.current = setTimeout(() => setPhase("idle"), 1400);
  }, [onConfirm]);

  const start = () => {
    if (phase !== "idle") return;
    lastStart.current = performance.now();
    setPhase("holding");
    clear();
    timer.current = setTimeout(finish, duration);
  };
  const cancel = () => {
    if (phase !== "holding") return;
    clear();
    setPhase("idle");
  };

  return (
    <button
      type="button"
      className={"hold " + (phase === "holding" ? "is-holding " : phase === "done" ? "is-done " : "") + className}
      style={{ ["--hold-ms" as string]: `${duration}ms` }}
      onPointerDown={(e) => { if (e.button === 0) start(); }}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); }
      }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") cancel(); }}
      onBlur={cancel}
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => {
        // No pointer/key press came first → synthesised by assistive tech.
        if (phase === "idle" && performance.now() - lastStart.current > 1500) finish();
      }}
    >
      <span className="hold-fill" aria-hidden />
      <svg viewBox="0 0 16 16" fill="none" aria-hidden className="hold-ring">
        {phase === "done" ? (
          <path d="M3.5 8.5 L6.5 11.5 L12.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <path d="M3 5.5 H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M6.5 5.5 V4 H9.5 V5.5 M4.5 5.5 L5.2 13 H10.8 L11.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
      <span aria-live="polite">{phase === "done" ? doneLabel : label}</span>
    </button>
  );
}

/* ─── Skeleton handoff (image covers) ────────────────────────────────────
   A shimmer placeholder sits under the photo; when the photo arrives it
   sharpens and fades in while the skeleton fades out. The image is only
   hidden once we know (after mount) that it has not loaded yet, so without
   JavaScript — or with a cached image — it simply shows. */

export function CoverImage({ className = "", alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "loaded">("idle");

  useLayoutEffect(() => {
    const img = ref.current;
    if (img && !img.complete) setState("loading");
  }, []);

  return (
    <>
      <span aria-hidden className="cover-skeleton skeleton" data-state={state === "loading" ? "loading" : "loaded"} />
      <Image
        {...props}
        ref={ref}
        alt={alt}
        data-state={state}
        onLoad={() => setState("loaded")}
        onError={() => setState("loaded")}
        className={"cover-img " + className}
      />
    </>
  );
}

/* ─── Tab pill glide ─────────────────────────────────────────────────────
   Filter buttons with one shared indicator that glides to the active one. */

export function PillTabs({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: readonly { value: string; label: string; count?: number }[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  // First placement must not animate from the corner.
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const active = wrapRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!active) return;
    setBox({ x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight });
  }, []);

  useLayoutEffect(() => { measure(); }, [measure, value, tabs]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const id = requestAnimationFrame(() => setReady(true));
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => { cancelAnimationFrame(id); ro.disconnect(); };
  }, [measure]);

  return (
    <div ref={wrapRef} role="group" aria-label={label} className="pill-tabs">
      <span
        aria-hidden
        className="pill-tabs-indicator"
        style={
          box
            ? { width: box.w, height: box.h, transform: `translate3d(${box.x}px, ${box.y}px, 0)`, transitionDuration: ready ? undefined : "0s" }
            : { opacity: 0 }
        }
      />
      {tabs.map((t) => (
        <button
          key={t.value}
          type="button"
          aria-pressed={t.value === value}
          onClick={() => onChange(t.value)}
          className="pill-tab"
        >
          {t.label}
          {t.count != null && <span className="count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

/* ─── Search expand ──────────────────────────────────────────────────────
   An icon button that opens into a search field, and folds away again when
   it is left empty. */

export function SearchExpand({
  value,
  onChange,
  label,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const expanded = open || value !== "";

  return (
    <div
      role="search"
      className={"search-expand" + (expanded ? " is-open" : "")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node) && value === "") setOpen(false);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        className="search-expand-btn"
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => {
          if (expanded && value === "") { setOpen(false); return; }
          setOpen(true);
          inputRef.current?.focus();
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15 15 L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") { onChange(""); setOpen(false); btnRef.current?.focus(); }
        }}
        aria-label={label}
        placeholder={placeholder}
        tabIndex={expanded ? 0 : -1}
        autoComplete="off"
        enterKeyHint="search"
      />
      {value !== "" && (
        <button
          type="button"
          className="search-expand-clear"
          aria-label="Clear search"
          onClick={() => { onChange(""); inputRef.current?.focus(); }}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden width="14" height="14">
            <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
