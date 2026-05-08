"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

type NavItem = { label: string; href: string };

type Props = {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
};

export function KBAMobileDrawer({ open, onClose, navItems }: Props) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;
    if (prefersReducedMotion) return;

    tl.current?.kill();

    gsap.set(overlay, { opacity: 0, pointerEvents: "none" });
    gsap.set(panel, { xPercent: 8, opacity: 0 });

    const timeline = gsap.timeline({ paused: true });
    timeline
      .to(overlay, {
        opacity: 1,
        duration: 0.2,
        ease: "power2.out",
        onStart: () => gsap.set(overlay, { pointerEvents: "auto" }),
      })
      .to(panel, { xPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, 0)
      .fromTo(
        panel.querySelectorAll("[data-drawer-item]"),
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", stagger: 0.04 },
        0.05,
      );

    timeline.eventCallback("onReverseComplete", () => {
      gsap.set(overlay, { pointerEvents: "none" });
    });

    tl.current = timeline;
  }, [prefersReducedMotion]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    if (prefersReducedMotion) {
      gsap.set(overlay, { opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" });
      gsap.set(panel, { xPercent: open ? 0 : 8, opacity: open ? 1 : 0 });
      return;
    }

    const timeline = tl.current;
    if (!timeline) return;

    if (open) timeline.play();
    else timeline.reverse();
  }, [open, prefersReducedMotion]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={[
        "fixed inset-0 z-[60] lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
    >
      <div
        ref={overlayRef}
        onClick={onClose}
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="absolute right-0 top-0 h-full w-[86%] max-w-sm overflow-hidden rounded-l-[2.25rem] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.22)]"
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <div className="leading-tight">
            <div className="font-serif text-xl tracking-tight text-kb-ink">K</div>
            <div className="text-xs font-semibold tracking-[0.22em] text-kb-muted">
              BEAUTY ACADEMY
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white/70 text-kb-ink backdrop-blur transition hover:bg-white"
            aria-label="Fermer le menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 px-6">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                data-drawer-item
                className="group flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium text-kb-ink transition hover:bg-kb-cream"
              >
                <span>{item.label}</span>
                <span className="text-kb-muted transition group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-7 px-6" data-drawer-item>
          <Link
            href="#contact"
            onClick={onClose}
            className="flex h-12 w-full items-center justify-center rounded-[10px] bg-kb-pink text-sm font-semibold text-white shadow-[0_12px_30px_rgba(204,113,135,0.22)] transition hover:bg-kb-pink-600"
          >
            Réserver un appel
          </Link>
        </div>

        <div className="mt-6 px-6 text-xs leading-5 text-kb-muted" data-drawer-item>
          Accès rapide aux sections. Le menu se referme automatiquement.
        </div>
      </div>
    </div>
  );
}
