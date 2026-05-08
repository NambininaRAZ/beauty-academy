"use client";

import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Container } from "./Container";
import { KBAMobileDrawer } from "./KBAMobileDrawer";

type NavItem = { label: string; href: string; hasDropdown?: boolean };

export function KBAHeader() {
  const navItems: NavItem[] = useMemo(
    () => [
      { label: "Accueil", href: "#accueil" },
      { label: "Formations", href: "#formations", hasDropdown: true },
      { label: "Boutique", href: "#boutique" },
      { label: "À propos", href: "#apropos" },
      { label: "Avis élèves", href: "#avis" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-kb-cream/90">
        <Container>
          <div className="flex h-10 items-center justify-center text-center text-[11px] font-medium tracking-wide text-kb-ink/80">
            <span className="hidden sm:inline font-semibold">OFFRE DE LANCEMENT :</span>
            <span className="ml-2">-10% sur toutes nos formations jusqu’au 31 Mai !</span>
            <Link
              href="#formations"
              className="ml-3 underline decoration-kb-pink/50 underline-offset-4 transition hover:decoration-kb-pink"
            >
              Découvrir l’offre
            </Link>
          </div>
        </Container>
      </div>

      <div
        className={[
          "border-b border-black/5 bg-white/70 backdrop-blur-md",
          scrolled ? "shadow-[0_10px_30px_rgba(0,0,0,0.06)]" : "shadow-none",
        ].join(" ")}
      >
        <Container>
          <div className="flex h-[74px] items-center justify-between gap-4">
            <Link href="#accueil" className="flex items-center gap-3">
              <div className="font-serif text-3xl leading-none text-kb-ink">K</div>
              <div className="leading-tight">
                <div className="font-serif text-[17px] tracking-tight">
                  <span className="text-kb-pink">BEAUTY</span>
                </div>
                <div className="text-[10px] font-semibold tracking-[0.28em] text-kb-muted">
                  ACADEMY
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative flex items-center gap-1 text-[13px] font-semibold tracking-wide text-kb-ink/80 transition hover:text-kb-ink"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown ? (
                    <ChevronDown className="h-4 w-4 opacity-70 transition group-hover:opacity-100" />
                  ) : null}
                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-kb-pink transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/60 text-kb-ink backdrop-blur transition hover:bg-white"
                aria-label="Rechercher"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/60 text-kb-ink backdrop-blur transition hover:bg-white"
                aria-label="Panier"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
              </button>

              <Link
                href="#contact"
                className="hidden md:inline-flex h-11 items-center justify-center rounded-[30px] bg-kb-pink px-5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(204,113,135,0.22)] transition hover:bg-kb-pink-600"
              >
                Réserver un appel
              </Link>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white/70 text-kb-ink backdrop-blur transition hover:bg-white lg:hidden"
                aria-label="Ouvrir le menu"
                aria-expanded={drawerOpen}
                aria-controls="kba-mobile-drawer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Container>
      </div>

      <div id="kba-mobile-drawer">
        <KBAMobileDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          navItems={navItems.map(({ label, href }) => ({ label, href }))}
        />
      </div>
    </div>
  );
}
