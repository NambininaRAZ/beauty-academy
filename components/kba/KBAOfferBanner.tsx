"use client";

import { ArrowRight, BadgeCheck, LifeBuoy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

type BannerImage = {
  src: string;
  alt: string;
};

export function KBAOfferBanner() {
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const images: BannerImage[] = [
    { src: "/hero_fille.png", alt: "Formation en classe" },
    { src: "/ongle_header.png", alt: "Pose ongulaire" },
    { src: "/ongle_header.png", alt: "Nail design" },
  ];

  return (
    <section className="bg-gradient-to-r from-[#f8d7dc] via-[#f4c6ce] to-[#f2bcc7] py-14 sm:py-16">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="relative w-full">
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-8">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-ink/75">
                2 JOURS POUR CHANGER TON AVENIR
              </div>

              <h3 className="mt-3 font-serif text-[30px] leading-[1.08] tracking-tight text-kb-ink sm:text-[38px]">
                Formation Prothésiste Ongulaire
              </h3>

              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <div className="font-serif text-[28px] font-semibold tracking-tight text-kb-ink sm:text-[32px]">
                  300€
                </div>
                <div className="text-[13px] font-medium text-kb-ink/60">
                  au lieu de 350€
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="#contact"
                  className="inline-flex h-11 items-center gap-3 rounded-[10px] bg-kb-ink px-5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(0,0,0,0.18)] transition hover:bg-black"
                >
                  <span>Réserver maintenant</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/12">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>

                <div className="flex items-center gap-4 text-[13px] font-medium text-kb-ink/65">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/45 text-kb-pink">
                      <LifeBuoy className="h-4 w-4" />
                    </span>
                    <span>Support inclus</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/45 text-kb-pink">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                    <span>Certification</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-[12px] font-medium text-kb-ink/60">
                Places limitées pour maintenir la qualité.
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="grid items-center justify-items-center gap-6 lg:grid-cols-[1fr_auto] lg:justify-items-end">
                <div className="lg:hidden">
                  <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none]">
                    {images.map((img) => (
                      <div
                        key={img.alt}
                        className="relative h-[98px] w-[140px] shrink-0 overflow-hidden rounded-2xl bg-white/25 shadow-[0_18px_50px_rgba(0,0,0,0.12)]"
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="hidden grid-cols-3 gap-4 lg:grid lg:-translate-x-4">
                  {images.map((img) => (
                    <div
                      key={img.alt}
                      className="relative h-[150px] w-[180px] overflow-hidden rounded-2xl bg-white/25 shadow-[0_18px_50px_rgba(0,0,0,0.12)]"
                    >
                      <Image src={img.src} alt={img.alt} fill className="object-cover" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center lg:justify-end lg:justify-self-end">
                  <div className="relative grid h-[126px] w-[126px] place-items-center overflow-hidden rounded-full bg-white shadow-[0_18px_55px_rgba(0,0,0,0.12)]">
                    <svg
                      viewBox="0 0 120 120"
                      className="absolute inset-0 h-full w-full pointer-events-none"
                      aria-hidden="true"
                    >
                      <defs>
                        <path
                          id="kba-offer-ring"
                          d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                        />
                      </defs>
                      <g transform="rotate(-90 60 60)">
                        {!prefersReducedMotion ? (
                          <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="-90 60 60"
                            to="270 60 60"
                            dur="12s"
                            repeatCount="indefinite"
                          />
                        ) : null}
                        <text
                          fill="rgba(31,27,28,0.72)"
                          fontSize="9.5"
                          fontWeight="600"
                          letterSpacing="2.1"
                        >
                          <textPath href="#kba-offer-ring" startOffset="50%" textAnchor="middle">
                            OFFRE SPÉCIALE • JUSQU’AU 31 MAI
                          </textPath>
                        </text>
                      </g>
                    </svg>

                    <div className="relative text-center">
                      <div className="text-[30px] font-semibold tracking-tight text-kb-ink">
                        -50€
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
