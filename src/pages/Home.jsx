import Hero from "../features/home/components/Hero";
import StatsBar from "../components/StatsBar";
import FeaturedCategories from "../components/FeaturedCategories";
import OccasionBanner from "../components/OccasionBanner";
import Bestsellers from "../components/Bestsellers";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import InstagramFeed from "../components/InstagramFeed";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturedCategories />
      <OccasionBanner />
      <Bestsellers />
      <Services />
      <Testimonials />
      <InstagramFeed />
      <FAQ />
      <CTASection />
    </>
  );
}
