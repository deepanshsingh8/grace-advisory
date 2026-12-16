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
   The action fires after the button is held for `duration` ms, with a fill
   that tracks the hold. Works with mouse, touch and keyboard (hold Space or
   Enter). For people who cannot hold — screen-reader taps, voice control,
   switch access — a short press arms the button and a second press within
   a few seconds confirms; a bare click from assistive tech confirms at once. */

export function HoldToConfirm({
  onConfirm,
  label,
  armedLabel = "Press again to confirm",
  doneLabel = "Done",
  duration = 900,
  className = "",
}: {
  onConfirm: () => void;
  label: string;
  armedLabel?: string;
  doneLabel?: string;
  duration?: number;
  className?: string;
}) {
  type Phase = "idle" | "holding" | "armed" | "done";
  const [phase, setPhaseState] = useState<Phase>("idle");
  // Mirrored in a ref so event handlers always see the current phase.
  const phaseRef = useRef<Phase>("idle");
  const setPhase = (p: Phase) => { phaseRef.current = p; setPhaseState(p); };
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastStart = useRef(0);
  const startedArmed = useRef(false);
  const armedAt = useRef(0);

  const clear = () => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
  };
  useEffect(() => clear, []);

  const finish = () => {
    clear();
    setPhase("done");
    onConfirm();
    timer.current = setTimeout(() => setPhase("idle"), 1400);
  };
  const start = () => {
    const p = phaseRef.current;
    if (p !== "idle" && p !== "armed") return;
    // A second press only counts once the first has clearly ended, so an
    // accidental double-click does not confirm.
    startedArmed.current = p === "armed" && performance.now() - armedAt.current > 450;
    lastStart.current = performance.now();
    clear();
    setPhase("holding");
    timer.current = setTimeout(finish, duration);
  };
  /** Released early: arm for a second press (or stand down on blur). */
  const cancel = (arm: boolean) => {
    if (phaseRef.current === "armed" && !arm) { clear(); setPhase("idle"); return; }
    if (phaseRef.current !== "holding") return;
    clear();
    if (arm) {
      setPhase("armed");
      if (!startedArmed.current) armedAt.current = performance.now();
      timer.current = setTimeout(() => setPhase("idle"), 3500);
    } else {
      setPhase("idle");
    }
  };

  return (
    <button
      type="button"
      className={"hold " + (phase === "idle" ? "" : `is-${phase} `) + className}
      style={{ ["--hold-ms" as string]: `${duration}ms` }}
      onPointerDown={(e) => { if (e.button === 0) start(); }}
      onPointerUp={() => cancel(true)}
      onPointerLeave={() => { if (phaseRef.current === "holding") cancel(false); }}
      onPointerCancel={() => cancel(false)}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); }
      }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") cancel(true); }}
      onBlur={() => cancel(false)}
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => {
        if (phaseRef.current === "done") return;
        const second = startedArmed.current;
        startedArmed.current = false;
        // Second short press, or a click with no press before it (assistive tech).
        if (second || performance.now() - lastStart.current > 1500) finish();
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
      <span aria-live="polite">{phase === "done" ? doneLabel : phase === "armed" ? armedLabel : label}</span>
    </button>
  );
}

/* ─── Skeleton handoff (image covers) ────────────────────────────────────
   A shimmer placeholder sits under the photo; when the photo arrives it
   sharpens and fades in while the skeleton fades out. The image is only
   hidden once we know (after mount) that it has not loaded yet, so without
   JavaScript — or with a cached image — it simply shows. Priority (above the
   fold) images skip the effect so the first paint is never delayed. */

export function CoverImage({ className = "", alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "loaded">("idle");

  useLayoutEffect(() => {
    const img = ref.current;
    if (img && !img.complete && !props.priority) setState("loading");
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    <div ref={wrapRef} role="group" aria-label={label} className="pill-tabs" data-ready={box ? "" : undefined}>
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
        // Keep focus where it is on press, so the field's blur handler does
        // not close it just before this click re-opens it (Safari, Firefox).
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          if (expanded && value === "") { setOpen(false); inputRef.current?.blur(); return; }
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
