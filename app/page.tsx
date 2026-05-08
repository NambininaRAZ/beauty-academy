import { KBAHeader } from "../components/kba/KBAHeader";
import { KBAHero } from "../components/kba/KBAHero";
import { KBAFeaturedTrainings } from "../components/kba/KBAFeaturedTrainings";
import { KBAThirdBlock } from "../components/kba/KBAThirdBlock";
import { KBAOfferBanner } from "../components/kba/KBAOfferBanner";
import { KBAInstagramStrip } from "../components/kba/KBAInstagramStrip";
import { KBAFooter } from "../components/kba/KBAFooter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      <header>
        <KBAHeader />
      </header>
      <main className="flex-1">
        <KBAHero />
        <KBAFeaturedTrainings />
        <KBAThirdBlock />
        <KBAOfferBanner />
        <KBAInstagramStrip />
      </main>
      <KBAFooter />
    </div>
  );
}
