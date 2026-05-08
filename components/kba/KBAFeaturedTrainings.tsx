import {
  Infinity,
  LifeBuoy,
  Package,
  UsersRound,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Training = {
  title: string;
  subtitle: string;
  price: string;
  bullets: string[];
  imageSrc: string;
  badge?: string;
  cta: string;
  ctaVariant: "primary" | "secondary";
};

function TrainingCard({ training }: { training: Training }) {
  return (
    <div className="snap-start flex h-full flex-col overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_18px_55px_rgba(0,0,0,0.06)]">
      <div className="relative h-[150px] w-full">
        <Image
          src={training.imageSrc}
          alt={training.title}
          fill
          className="object-cover"
        />
        {training.badge ? (
          <div className="absolute left-4 top-4 rounded-full bg-kb-pink px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white">
            {training.badge}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="font-serif text-[18px] leading-6 text-kb-ink">
          {training.title}
        </div>
        <div className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-kb-muted">
          {training.subtitle}
        </div>

        <div className="mt-3 text-[18px] font-semibold tracking-tight text-kb-ink">
          {training.price}
        </div>

        <ul className="mt-4 space-y-2 text-[12px] leading-5 text-kb-ink/85">
          {training.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kb-ink/60" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className={[
            "mt-6 flex h-11 w-full items-center justify-center rounded-[10px] text-sm font-semibold transition",
            training.ctaVariant === "primary"
              ? "bg-kb-pink text-white shadow-[0_12px_30px_rgba(204,113,135,0.20)] hover:bg-kb-pink-600"
              : "border border-black/15 bg-white text-kb-ink hover:bg-kb-cream",
          ].join(" ")}
        >
          {training.cta}
        </Link>
      </div>
    </div>
  );
}

export function KBAFeaturedTrainings() {
  const trainings: Training[] = [
    {
      title: "Prothésiste Ongulaire",
      subtitle: "2 JOURS INTENSIFS",
      price: "300€",
      bullets: [
        "Pose de + d’ongles",
        "Babyboomer",
        "French parfaite",
        "Finitions professionnelles",
      ],
      imageSrc: "/ongle_header.png",
      badge: "BEST-SELLER",
      cta: "Réserver ma place.",
      ctaVariant: "primary",
    },
    {
      title: "Cils : Pose Cil à Cil",
      subtitle: "FORMATION DÉBUTANTE",
      price: "350€",
      bullets: [
        "Maîtrise de la pose cil à cil",
        "Isolation parfaite",
        "Effet naturel",
        "Retouches",
      ],
      imageSrc: "/pose_cil.webp",
      cta: "Réserver ma place..",
      ctaVariant: "secondary",
    },
    {
      title: "Cils : Volume Russe",
      subtitle: "FORMATION AVANCÉE",
      price: "450€",
      bullets: [
        "Technique volume russe",
        "Efficacité et rapidité",
        "Mapping",
        "Retouches",
      ],
      imageSrc: "/volume_russe.jpg",
      cta: "Réserver ma place..",
      ctaVariant: "secondary",
    },
    {
      title: "Nail Art & Décorations",
      subtitle: "2 JOURS",
      price: "250€",
      bullets: [
        "Nail art tendance",
        "Strass, chrome, babyboomer",
        "Effets spéciaux",
        "Atelier pratique",
      ],
      imageSrc: "/nai_aire.jpg",
      cta: "Réserver ma place..",
      ctaVariant: "secondary",
    },
    {
      title: "Business & Branding",
      subtitle: "100% EN LIGNE",
      price: "200€",
      bullets: [
        "Créer son activité",
        "Tarification & devis",
        "Attraction de clients",
        "Personal branding",
      ],
      imageSrc: "/busness_branding.jpg",
      cta: "En savoir plus..",
      ctaVariant: "secondary",
    },
  ];

  const perks = [
    { icon: <Wallet className="h-4 w-4" />, label: "Paiement en 3x sans frais" },
    { icon: <Package className="h-4 w-4" />, label: "Kit de démarrage inclus" },
    { icon: <LifeBuoy className="h-4 w-4" />, label: "Support après formation" },
    { icon: <UsersRound className="h-4 w-4" />, label: "Groupe privé d’entraide" },
    { icon: <Infinity className="h-4 w-4" />, label: "Accès à vie aux supports" },
  ];

  return (
    <section id="formations" className="bg-white py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-pink">
              NOS FORMATIONS PHARES
            </div>
            <h2 className="mt-3 max-w-2xl font-serif text-[32px] leading-[1.08] tracking-tight text-kb-ink sm:text-[40px] lg:max-w-none lg:whitespace-nowrap">
              Des formations concrètes pour un métier <span className="text-kb-pink">rentable</span>
            </h2>
          </div>

          <Link
            href="#formations"
            className="hidden h-11 items-center gap-3 rounded-[10px] border border-black/15 bg-white px-4 text-sm font-semibold text-kb-ink transition hover:bg-kb-cream sm:inline-flex"
          >
            <span>Voir toutes les formations</span>
            <span className="text-kb-muted">→</span>
          </Link>
        </div>

        <div className="mt-10">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-6 md:hidden">
            {trainings.map((t) => (
              <div key={t.title} className="w-[290px] shrink-0">
                <TrainingCard training={t} />
              </div>
            ))}
          </div>

          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:hidden">
            {trainings.map((t) => (
              <TrainingCard key={t.title} training={t} />
            ))}
          </div>

          <div className="hidden gap-6 lg:grid lg:grid-cols-5">
            {trainings.map((t) => (
              <TrainingCard key={t.title} training={t} />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-3 text-[12px] font-medium text-kb-muted sm:grid-cols-2 lg:grid-cols-5">
          {perks.map((p) => (
            <div key={p.label} className="flex items-center justify-center gap-2 rounded-2xl bg-kb-cream px-4 py-3">
              <span className="text-kb-pink">{p.icon}</span>
              <span className="text-center">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
