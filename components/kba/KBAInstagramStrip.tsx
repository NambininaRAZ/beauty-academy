import Image from "next/image";

type Props = {
  handle?: string;
  images?: { src: string; alt: string }[];
};

export function KBAInstagramStrip({
  handle = "@kbeauty.academy",
  images = [
    { src: "/ongle_header.png", alt: "Instagram 1" },
    { src: "/prothesie.jpg", alt: "Instagram 2" },
    { src: "/hero_fille.png", alt: "Instagram 3" },
    { src: "/ongle_2.webp", alt: "Instagram 4" },
    { src: "/ongle_header.png", alt: "Instagram 5" },
    { src: "/hero_fille.png", alt: "Instagram 6" },
    { src: "/ongle_header.png", alt: "Instagram 7" },
  ],
}: Props) {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-kb-pink">
              SUIVEZ-NOUS SUR INSTAGRAM
            </div>
            <div className="mt-2 break-words font-serif text-[24px] font-semibold tracking-tight text-kb-ink sm:text-[28px]">
              {handle}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex snap-x snap-mandatory justify-center gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:justify-start">
              {images.map((img) => (
                <div
                  key={img.alt}
                  className="relative h-[78px] w-[92px] shrink-0 snap-start overflow-hidden rounded-2xl border border-black/5 bg-kb-cream shadow-[0_12px_30px_rgba(0,0,0,0.06)] sm:h-[86px] sm:w-[106px] lg:h-[90px] lg:w-[118px]"
                >
                  <Image src={img.src} alt={img.alt} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
