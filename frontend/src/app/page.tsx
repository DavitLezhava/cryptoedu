import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedCourses from "./components/FeaturedCourses";
import FeaturesSection from "./components/FeaturesSection";
import LatestInsights from "./components/LatestInsights";
import PopularTopics from "./components/PopularTopics";
import CommunityBanner from "./components/CommunityBanner";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#12132A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedCourses />
        <FeaturesSection />
        <LatestInsights />
        <PopularTopics />
        <CommunityBanner />
        <PricingSection />
        <Footer />
      </main>
    </div>
  );
}