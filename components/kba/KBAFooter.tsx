import Link from "next/link";
import { Container } from "./Container";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "./SocialIcons";

type FooterLink = { label: string; href: string };

function FooterColumn({
  title,
  links = [],
}: {
  title: string;
  links?: FooterLink[];
}) {
  const uniqueLinks = Array.from(
    new Map(links.map((l) => [`${l.label}__${l.href}`, l] as const)).values(),
  );

  return (
    <div>
      <div className="text-[11px] font-semibold tracking-[0.22em] text-white/55">
        {title}
      </div>
      <div className="mt-4 space-y-2">
        {uniqueLinks.map((l) => (
          <Link
            key={`${l.label}-${l.href}`}
            href={l.href}
            className="block text-[13px] font-medium text-white/80 transition hover:text-white"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function KBAFooter() {
  const formations: FooterLink[] = [
    { label: "Prothésie Ongulaire", href: "#formations" },
    { label: "Cil à Cil", href: "#formations" },
    { label: "Volume Russe", href: "#formations" },
    { label: "Nail Art", href: "#formations" },
    { label: "Business", href: "#formations" },
  ];

  const informations: FooterLink[] = [
    { label: "À propos", href: "#apropos" },
    { label: "Financement", href: "#" },
    { label: "Conditions générales", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Contact", href: "#contact" },
  ];

  const ressources: FooterLink[] = [
    { label: "Avis élèves", href: "#avis" },
    { label: "Blog", href: "#blog" },
    { label: "Nos CGU", href: "#" },
    { label: "E-book", href: "#" },
    { label: "Nous Rejoindre", href: "#" },
  ];

  const socials = [
    { label: "TikTok", Icon: TikTokIcon, href: "#" },
    { label: "YouTube", Icon: YouTubeIcon, href: "#" },
    { label: "Facebook", Icon: FacebookIcon, href: "#" },
    { label: "Instagram", Icon: InstagramIcon, href: "#" },
  ];

  return (
    <footer className="bg-[#0f0f12] text-white">
      <div className="border-t border-white/10 py-14">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.9fr_0.9fr_0.9fr_1.2fr] lg:gap-8">
            <div>
              <Link href="#accueil" className="inline-flex items-center gap-3">
                <div className="font-serif text-3xl leading-none text-white">K</div>
                <div className="leading-tight">
                  <div className="font-serif text-[17px] tracking-tight text-white">
                    BEAUTY
                  </div>
                  <div className="text-[10px] font-semibold tracking-[0.28em] text-white/60">
                    ACADEMY
                  </div>
                </div>
              </Link>

              <div className="mt-4 max-w-sm text-[13px] leading-6 text-white/70">
                La référence des formations beauté. Lance ta carrière, deviens expert·e.
              </div>

              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ label, Icon, href }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </Link>
                ))}
              </div>
            </div>

            <FooterColumn title="FORMATIONS" links={formations} />
            <FooterColumn title="INFORMATIONS" links={informations} />
            <FooterColumn title="RESSOURCES" links={ressources} />

            <div>
              <div className="text-[11px] font-semibold tracking-[0.22em] text-white/55">
                REJOINS NOTRE COMMUNAUTÉ
              </div>
              <div className="mt-4 text-[13px] leading-6 text-white/70">
                Conseils, nouveautés et tips exclusifs.
              </div>

              <form className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="email"
                  placeholder="Ton e-mail"
                  className="h-11 w-full rounded-[10px] border border-white/15 bg-white/5 px-4 text-[13px] text-white placeholder:text-white/45 outline-none focus:border-white/25"
                />
                <button
                  type="submit"
                  className="h-11 shrink-0 rounded-[10px] bg-kb-pink px-5 text-[13px] font-semibold text-white shadow-[0_12px_30px_rgba(204,113,135,0.18)] transition hover:bg-kb-pink-600"
                >
                  S’inscrire
                </button>
              </form>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
