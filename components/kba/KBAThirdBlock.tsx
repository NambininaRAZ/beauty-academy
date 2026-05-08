import {
  ArrowRight,
  Check,
  Phone,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type ResultImage = {
  src: string;
  label: string;
  align: "left" | "right";
};

type Product = {
  title: string;
  subtitle: string;
  price: string;
  imageSrc: string;
};

export function KBAThirdBlock() {
  const resultImages: ResultImage[] = [
    { src: "/ongle_1.webp", label: "Avant", align: "left" },
    { src: "/ongle_2.webp", label: "Après", align: "right" },
  ];

  const products: Product[] = [
    {
      title: "Kit Prothésiste",
      subtitle: "Complet",
      price: "98,90€",
      imageSrc: "/Kit_prothesie.jpg",
    },
    {
      title: "Kit Cil à Cil", 
      subtitle: "Complet",
      price: "68,90€",
      imageSrc: "/Kit_cil.webp",
    },
    {
      title: "Lampe UV/LED",
      subtitle: "Professionnelle",
      price: "49,90€",
      imageSrc: "/lampe_uv.jpg",
    },
  ];

  const reasons = [
    "Formations 100% pratiques",
    "Format intensif & efficace",
    "Petits groupes",
    "Formateurs expérimentés",
    "Certification incluse",
    "Suivi personnalisé",
    "Pédagogie axée résultats",
  ];

  return (
    <section id="bloc-3" className="bg-kb-cream py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-muted">
              RÉSULTATS RÉELS
            </div>
            <h3 className="mt-3 max-w-md font-serif text-[28px] leading-[1.12] tracking-tight text-kb-ink sm:text-[32px]">
              Elles ont changé de vie grâce à nos formations
            </h3>

            <div className="mt-6 overflow-hidden rounded-3xl border border-black/10 bg-white">
              <div className="relative grid grid-cols-2">
                {resultImages.map((img) => (
                  <div key={img.label} className="relative h-[170px] sm:h-[210px]">
                    <Image src={img.src} alt={img.label} fill className="object-cover" />
                    <div
                      className={[
                        "absolute bottom-3 rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold text-white",
                        img.align === "left" ? "left-3" : "right-3",
                      ].join(" ")}
                    >
                      {img.label}
                    </div>
                  </div>
                ))}
                <div className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white text-kb-ink shadow-sm">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="#avis"
                className="inline-flex min-h-11 items-center gap-3 rounded-[10px] border border-black/15 bg-white px-4 py-2 text-sm font-semibold leading-4 text-kb-ink transition hover:bg-kb-cream"
              >
                <span>Voir tous les témoignages</span>
                <span className="text-kb-muted">→</span>
              </Link>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="grid h-8 w-8 place-items-center rounded-full border border-white bg-gradient-to-br from-kb-pink/18 to-white text-[11px] font-semibold text-kb-ink shadow-sm"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-[12px] font-semibold text-kb-ink">
                  +2500 élèves satisfaites
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-pink">
              BOUTIQUE PROFESSIONNELLE
            </div>
            <h3 className="mt-3 font-serif text-[26px] leading-[1.12] tracking-tight text-kb-ink sm:text-[32px]">
              Tout le matériel pour réussir
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div
                  key={p.title}
                  className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_18px_55px_rgba(0,0,0,0.06)]"
                >
                  <div className="relative h-[130px] w-full bg-kb-cream">
                    <Image
                      src={p.imageSrc}
                      alt={p.title}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[13px] font-semibold text-kb-ink">
                      {p.title}
                    </div>
                    <div className="mt-1 text-[12px] font-medium text-kb-muted">
                      {p.subtitle}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-[14px] font-semibold text-kb-ink">
                        {p.price}
                      </div>
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-kb-ink transition hover:bg-kb-cream"
                        aria-label="Ajouter au panier"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Link
                href="#boutique"
                className="inline-flex min-h-10 w-full max-w-[260px] items-center justify-center rounded-[10px] border border-black/15 bg-white px-4 py-2 text-center text-[12px] font-semibold leading-4 text-kb-ink transition hover:bg-kb-cream"
              >
                <span>Voir toute la boutique</span>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-kb-pink/10 p-6 sm:p-7 lg:col-span-2 xl:col-span-1">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-pink">
              POURQUOI NOUS CHOISIR ?
            </div>

            <div className="mt-5 space-y-3">
              {reasons.map((r) => (
                <div key={r} className="flex items-start gap-3 text-[13px] text-kb-ink">
                  <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-kb-pink shadow-sm">
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="leading-6">{r}</div>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-kb-pink px-4 py-3 text-[13px] font-semibold leading-4 text-white shadow-[0_12px_30px_rgba(204,113,135,0.22)] transition hover:bg-kb-pink-600 sm:gap-3 sm:px-5 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="text-center">Réserver un appel</span>
              <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
