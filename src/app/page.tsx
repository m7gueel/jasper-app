import Banner from "@/components/Banner";
import FeaturesSection from "@/components/FeaturesSection";
import PromoBanner from "@/components/PromoBanner";
import SubscribeSection from "@/components/SubscribeSection";
import WeeklyHighlightsSection from "@/components/WeeklyHighlightsSection";

export default function Home() {
  return (
    <div className="bg-[#111111]">
      <Banner />
      <section className="relative z-10 mx-auto max-w-[1280px] px-4 pb-10 pt-6 md:px-6 md:pb-14 md:pt-10">
        <FeaturesSection />
        <div className="mt-6 md:mt-8">
          <PromoBanner />
        </div>
        <div className="mt-8 md:mt-10">
          <SubscribeSection />
        </div>
        <div className="mt-8 md:mt-10">
          <WeeklyHighlightsSection />
        </div>
      </section>
    </div>
  );
}
