"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Single client component mounted once in the root layout.
 * Owns ALL pointer-driven effects:
 *   • Mouse parallax  → sets --mx, --my on :root (range -1..1)
 *   • Cursor spotlight on .has-spotlight cards → sets --cx, --cy locally
 *   • Magnetic CTAs   → springs .magnetic elements toward the cursor
 *   • Velocity tilt   → leans .tilt cards with the cursor's speed + direction
 *   • Custom dot cursor (gold)
 *   • Scroll reveal observer (re-binds on route change)
 *
 * Gracefully degrades for prefers-reduced-motion and touch devices.
 */
export function InteractiveLayer() {
  const pathname = usePathname();

  /* ── Reveal observer — re-runs on every route change ─────────────
     Critical: client-side navigation does NOT remount the layout, so
     a route-change effect must re-bind the IntersectionObserver to
     elements on the new page. Without this, .reveal elements on any
     non-initial page stay at opacity:0 forever. */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    // Defer one frame so newly-rendered route content is in the DOM.
    const id = requestAnimationFrame(() => {
      document.querySelectorAll(".reveal:not(.in), .reveal-stagger:not(.in)").forEach((el) => io.observe(el));
    });
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
    };
  }, [pathname]);

  /* ── Pointer-driven layer — set up once at mount ────────────────── */
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = matchMedia("(hover: none)").matches || matchMedia("(pointer: coarse)").matches;
    const cleanups: (() => void)[] = [];

    if (reduce) return () => cleanups.forEach((c) => c());

    /* ── Mouse parallax (root vars, lerped) ──────────────────────── */
    let tX = 0, tY = 0, cX = 0, cY = 0;
    let raf: number | null = null;
    const tick = () => {
      cX += (tX - cX) * 0.08;
      cY += (tY - cY) * 0.08;
      root.style.setProperty("--mx", cX.toFixed(3));
      root.style.setProperty("--my", cY.toFixed(3));
      if (Math.abs(tX - cX) > 0.001 || Math.abs(tY - cY) > 0.001) raf = requestAnimationFrame(tick);
      else raf = null;
    };
    const onMove = (e: MouseEvent) => {
      tX = (e.clientX / window.innerWidth) * 2 - 1;
      tY = (e.clientY / window.innerHeight) * 2 - 1;
      if (raf == null) raf = requestAnimationFrame(tick);
    };
    if (!isTouch) {
      window.addEventListener("mousemove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("mousemove", onMove));
    }
    // Tablets / phones: use device orientation if granted
    if (isTouch && "DeviceOrientationEvent" in window) {
      const onOrient = (e: DeviceOrientationEvent) => {
        if (e.gamma == null || e.beta == null) return;
        tX = Math.max(-1, Math.min(1, e.gamma / 30));
        tY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
        if (raf == null) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("deviceorientation", onOrient, { passive: true });
      cleanups.push(() => window.removeEventListener("deviceorientation", onOrient));
    }

    /* ── Cursor spotlight on cards ───────────────────────────────── */
    const onCardMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".has-spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.setProperty("--cx", `${x}%`);
      card.style.setProperty("--cy", `${y}%`);
    };
    document.addEventListener("mousemove", onCardMove, { passive: true });
    cleanups.push(() => document.removeEventListener("mousemove", onCardMove));

    /* ── Magnetic CTAs (delegated, so it survives client-side navigation) ──
       The button is pulled toward the cursor on a spring: it eases in, lags
       slightly behind the pointer, and settles back when the cursor leaves
       instead of snapping. */
    if (!isTouch) {
      const strength = 12;
      type Mag = { x: number; y: number; tx: number; ty: number };
      const mags = new Map<HTMLElement, Mag>();
      let active: HTMLElement | null = null;
      let mRaf: number | null = null;
      const magTick = () => {
        mags.forEach((m, el) => {
          m.x += (m.tx - m.x) * 0.16;
          m.y += (m.ty - m.y) * 0.16;
          const settled = m.tx === 0 && m.ty === 0 && Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05;
          if (settled || !el.isConnected) {
            el.style.transform = "";
            mags.delete(el);
          } else {
            el.style.transform = `translate3d(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px, 0)`;
          }
        });
        mRaf = mags.size ? requestAnimationFrame(magTick) : null;
      };
      const release = (el: HTMLElement) => {
        const m = mags.get(el);
        if (m) { m.tx = 0; m.ty = 0; }
      };
      const onMagneticMove = (e: MouseEvent) => {
        const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(".magnetic") ?? null;
        if (active && active !== btn) { release(active); active = null; }
        if (btn) {
          active = btn;
          let m = mags.get(btn);
          if (!m) { m = { x: 0, y: 0, tx: 0, ty: 0 }; mags.set(btn, m); }
          const r = btn.getBoundingClientRect();
          // Measure from the button's resting centre, not its displaced one.
          const dx = (e.clientX - (r.left - m.x + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top - m.y + r.height / 2)) / (r.height / 2);
          m.tx = Math.max(-1, Math.min(1, dx)) * strength;
          m.ty = Math.max(-1, Math.min(1, dy)) * strength * 0.7;
        }
        if (mags.size && mRaf == null) mRaf = requestAnimationFrame(magTick);
      };
      const onMagneticLeave = () => { if (active) { release(active); active = null; } };
      document.addEventListener("mousemove", onMagneticMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onMagneticLeave);
      cleanups.push(() => {
        document.removeEventListener("mousemove", onMagneticMove);
        document.documentElement.removeEventListener("mouseleave", onMagneticLeave);
        if (mRaf != null) cancelAnimationFrame(mRaf);
        mags.forEach((_, el) => { el.style.transform = ""; });
      });
    }

    /* ── Velocity tilt on .tilt cards ────────────────────────────────
       Cards lean in the direction the cursor is travelling, by an amount
       that depends on how fast it is moving, then spring back level. A slow
       cursor barely moves them; a quick pass gives a visible lean. */
    if (!isTouch) {
      const MAX = 5;        // degrees
      const GAIN = 3.2;     // degrees per (px/ms)
      type Tilt = { rx: number; ry: number; trx: number; try_: number };
      const tilts = new Map<HTMLElement, Tilt>();
      let lastX = 0, lastY = 0, lastT = 0;
      let tRaf: number | null = null;
      const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v));
      const tiltTick = () => {
        tilts.forEach((t, el) => {
          // Targets decay every frame, so the lean only lasts while moving.
          t.trx *= 0.86;
          t.try_ *= 0.86;
          t.rx += (t.trx - t.rx) * 0.14;
          t.ry += (t.try_ - t.ry) * 0.14;
          const still = Math.abs(t.rx) < 0.02 && Math.abs(t.ry) < 0.02 && Math.abs(t.trx) < 0.02 && Math.abs(t.try_) < 0.02;
          if (still || !el.isConnected) {
            el.style.transform = "";
            tilts.delete(el);
          } else {
            el.style.transform = `perspective(1100px) rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg)`;
          }
        });
        tRaf = tilts.size ? requestAnimationFrame(tiltTick) : null;
      };
      const onTiltMove = (e: MouseEvent) => {
        const now = e.timeStamp;
        const dt = now - lastT;
        const vx = dt > 0 && dt < 80 ? (e.clientX - lastX) / dt : 0;
        const vy = dt > 0 && dt < 80 ? (e.clientY - lastY) / dt : 0;
        lastX = e.clientX; lastY = e.clientY; lastT = now;
        const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".tilt");
        if (!card || (vx === 0 && vy === 0)) return;
        let t = tilts.get(card);
        if (!t) { t = { rx: 0, ry: 0, trx: 0, try_: 0 }; tilts.set(card, t); }
        t.try_ = clamp(vx * GAIN);
        t.trx = clamp(-vy * GAIN);
        if (tRaf == null) tRaf = requestAnimationFrame(tiltTick);
      };
      document.addEventListener("mousemove", onTiltMove, { passive: true });
      cleanups.push(() => {
        document.removeEventListener("mousemove", onTiltMove);
        if (tRaf != null) cancelAnimationFrame(tRaf);
        tilts.forEach((_, el) => { el.style.transform = ""; });
      });
    }

    /* ── Custom dot cursor ───────────────────────────────────────── */
    if (!isTouch) {
      const dot = document.createElement("div");
      dot.className = "cursor-dot";
      dot.setAttribute("aria-hidden", "true");
      document.body.appendChild(dot);

      let dx = window.innerWidth / 2, dy = window.innerHeight / 2;
      let cx2 = dx, cy2 = dy;
      let dRaf = 0;

      const move = (e: MouseEvent) => {
        dx = e.clientX; dy = e.clientY;
        if (!dot.classList.contains("is-active")) dot.classList.add("is-active");
      };
      const loop = () => {
        cx2 += (dx - cx2) * 0.22;
        cy2 += (dy - cy2) * 0.22;
        dot.style.transform = `translate3d(${cx2}px, ${cy2}px, 0) translate(-50%, -50%)`;
        dRaf = requestAnimationFrame(loop);
      };
      dRaf = requestAnimationFrame(loop);
      window.addEventListener("mousemove", move, { passive: true });

      const interactive = "a, button, .btn, .has-spotlight, [role='button']";
      const over = (e: Event) => {
        const t = e.target as HTMLElement | null;
        if (t && t.closest(interactive)) dot.classList.add("is-link");
      };
      const out = (e: Event) => {
        const t = e.target as HTMLElement | null;
        if (t && t.closest(interactive)) dot.classList.remove("is-link");
      };
      document.body.addEventListener("mouseover", over);
      document.body.addEventListener("mouseout", out);

      const leave = () => dot.classList.remove("is-active");
      const enter = () => dot.classList.add("is-active");
      window.addEventListener("mouseleave", leave);
      window.addEventListener("mouseenter", enter);

      cleanups.push(() => {
        cancelAnimationFrame(dRaf);
        window.removeEventListener("mousemove", move);
        document.body.removeEventListener("mouseover", over);
        document.body.removeEventListener("mouseout", out);
        window.removeEventListener("mouseleave", leave);
        window.removeEventListener("mouseenter", enter);
        dot.remove();
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
