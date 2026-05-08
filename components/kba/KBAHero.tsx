"use client";

import {
  BadgeCheck,
  GraduationCap,
  HandHeart,
  Phone,
  Star,
} from "lucide-react";
import Image from "next/image";
import { type ReactNode, useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { Container } from "./Container";
import { ButtonLink } from "./Button";
import { KBAHeroRight } from "./KBAHeroRight";

type Advantage = {
  title: string;
  description: string;
  icon: ReactNode;
};

export function KBAHero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const floatingStatsRef = useRef<HTMLDivElement | null>(null);
  const floatingCourseRef = useRef<HTMLDivElement | null>(null);
  const imageMaskRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const advantages: Advantage[] = useMemo(
    () => [
      {
        title: "Formations encadrées",
        description: "Apprenez avec des expertes",
        icon: <GraduationCap className="h-5 w-5" />,
      },
      {
        title: "Certification reconnue",
        description: "Attestation à la fin de la formation",
        icon: <BadgeCheck className="h-5 w-5" />,
      },
      {
        title: "Accompagnement",
        description: "Suivi, conseils et communauté privée",
        icon: <HandHeart className="h-5 w-5" />,
      },
    ],
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const root = rootRef.current;
    const imageMask = imageMaskRef.current;
    if (!root || !imageMask) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll("[data-fadeup]"),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.08,
        },
      );

      gsap.fromTo(
        imageMask,
        { clipPath: "inset(0 0 100% 0 round 2.5rem)" },
        {
          clipPath: "inset(0 0 0% 0 round 2.5rem)",
          duration: 1.1,
          ease: "power3.out",
          delay: 0.05,
        },
      );

      if (floatingStatsRef.current) {
        gsap.to(floatingStatsRef.current, {
          y: -8,
          duration: 2.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      if (floatingCourseRef.current) {
        gsap.to(floatingCourseRef.current, {
          y: -6,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="accueil" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-kb-cream" />

      <div
        ref={imageMaskRef}
        className="kba-hero-photo absolute inset-y-0 right-0 hidden w-full lg:block lg:w-[66%]"
        aria-hidden="true"
      >
        <Image
          src="/hero_fille.png"
          alt=""
          fill
          priority
          quality={90}
          className="object-cover object-[70%_center]"
        />
      </div>

      <div ref={rootRef} className="relative">
        <div className="absolute inset-y-0 right-0 hidden lg:block w-[60%]">
          <div className="h-full pl-6 pr-6 lg:pl-10 lg:pr-10">
            <KBAHeroRight
              floatingStatsRef={floatingStatsRef}
              floatingCourseRef={floatingCourseRef}
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:max-w-[1440px] lg:px-10">
          <div className="grid gap-10 pb-14 pt-10 lg:pb-20 lg:pt-14 lg:pr-[62%]">
            <div className="flex flex-col justify-center">
            <div
              data-fadeup
              className="inline-flex w-fit items-center rounded-full border border-black/5 bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-[0.22em] text-kb-ink shadow-[0_14px_40px_rgba(0,0,0,0.06)] backdrop-blur"
            >
              DEVENEZ EXPERTE
            </div>

            <h1
              data-fadeup
              className="mt-6 font-serif text-[42px] leading-[1.02] tracking-tight text-kb-ink sm:text-[52px] lg:text-[62px]"
            >
              <span className="block">Prothésiste</span>
              <span className="block">
                <span className="text-kb-pink">Ongulaire</span>{" "}
                <span className="text-kb-ink">&amp; Experte</span>
              </span>
              <span className="block">Cils</span>
            </h1>

            <p
              data-fadeup
              className="mt-5 max-w-xl text-[15px] leading-7 font-semibold text-kb-muted sm:text-[16px]"
            >
              Formations professionnelles 100% pratiques, accessibles et rentables.
            </p>

            <div
              data-fadeup
              className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-x-12 lg:gap-x-16"
            >
              {advantages.map((a) => (
                <div
                  key={a.title}
                  className="flex min-w-0 items-start gap-3"
                >
                  <div className="mt-0.5 shrink-0 text-kb-pink">
                    {a.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="whitespace-normal text-[13px] font-semibold leading-5 tracking-tight text-kb-ink">
                      {a.title}
                    </div>
                    <div className="mt-1 whitespace-normal text-[12px] leading-5 text-kb-muted">
                      {a.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              data-fadeup
              className="mt-8 grid gap-3 sm:flex sm:items-center"
            >
              <ButtonLink
                href="#formations"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Voir nos formations
              </ButtonLink>
              <ButtonLink
                href="#contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                leftIcon={<Phone className="h-[18px] w-[18px]" />}
              >
                Réserver un appel
              </ButtonLink>
            </div>

            <div
              data-fadeup
              className="mt-6 flex flex-wrap items-start gap-4"
            >
              <div className="flex -space-x-2">
                {["L", "S", "M", "A"].map((initial) => (
                  <div
                    key={initial}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white bg-gradient-to-br from-kb-pink/25 to-white text-xs font-semibold text-kb-ink shadow-sm"
                  >
                    {initial}
                  </div>
                ))}
              </div>

              <div className="min-w-[220px]">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-kb-gold"
                        fill="#F2C94C"
                      />
                    ))}
                  </div>
                  <div className="text-sm font-semibold text-kb-ink">4,9/5</div>
                </div>
                <div className="mt-1 text-[13px] font-medium text-kb-muted">
                  +1500 élèves déjà formées avec succès
                </div>
              </div>
            </div>
          </div>

            <div className="lg:hidden">
              <KBAHeroRight
                floatingStatsRef={floatingStatsRef}
                floatingCourseRef={floatingCourseRef}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
