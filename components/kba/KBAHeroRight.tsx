import Image from "next/image";
import { type RefObject } from "react";
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from "./SocialIcons";

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl bg-white/90 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="text-lg font-semibold tracking-tight text-kb-pink">
        {value}
      </div>
      <div className="mt-0.5 text-[11px] font-medium leading-4 text-kb-muted">
        {label}
      </div>
    </div>
  );
}

export function KBAHeroRight({
  floatingStatsRef,
  floatingCourseRef,
}: {
  floatingStatsRef: RefObject<HTMLDivElement | null>;
  floatingCourseRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="relative h-[430px] sm:h-[520px] lg:h-full lg:min-h-[680px]">
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] lg:hidden">
        <Image
          src="/hero_fille.png"
          alt="K Beauty Academy"
          fill
          priority
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
      </div>


      <div
        ref={floatingStatsRef}
        className="absolute right-2 top-20 hidden flex-col gap-3 sm:flex"
      >
        <StatCard value="+2500" label="Élèves formées" />
        <StatCard value="98%" label="Taux de satisfaction" />
        <StatCard value="100%" label="De réussite" />
      </div>

      <div
        ref={floatingCourseRef}
        className="absolute bottom-5 right-5 left-5 sm:left-auto sm:w-[440px]"
      >
        <div className="flex items-center gap-4 rounded-[2rem] border border-black/5 bg-gradient-to-r from-white/95 via-white/85 to-kb-pink/10 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.12)] backdrop-blur">
          <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-kb-pink/10">
            <Image
              src="/ongle_header.png"
              alt="Formation prothésiste ongulaire"
              fill
              className="object-cover object-[60%_30%]"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold tracking-[0.18em] text-kb-ink">
              FORMATION PROTHÉSISTE ONGULAIRE
            </div>
            <div className="mt-1 text-xs font-medium text-kb-muted">
              2 JOURS INTENSIFS
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight text-kb-ink">
              300€
            </div>
          </div>
          <div className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/70 text-kb-ink backdrop-blur">
            →
          </div>
        </div>
      </div>

      <div className="absolute right-2 top-[62%] hidden -translate-y-1/2 flex-col gap-2 lg:flex">
        {[
          { Icon: InstagramIcon, label: "Instagram" },
          { Icon: TikTokIcon, label: "TikTok" },
          { Icon: YouTubeIcon, label: "YouTube" },
          { Icon: FacebookIcon, label: "Facebook" },
        ].map(({ Icon, label }) => (
            <button
              key={label}
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/70 text-black shadow-sm backdrop-blur transition hover:bg-white"
              aria-label={label}
            >
              <Icon className="h-[18px] w-[18px]" />
            </button>
          ),
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:hidden">
        <div className="grid grid-cols-3 gap-3">
          <StatCard value="+2500" label="Élèves formées" />
          <StatCard value="98%" label="Satisfaction" />
          <StatCard value="100%" label="Réussite" />
        </div>
      </div>
    </div>
  );
}
