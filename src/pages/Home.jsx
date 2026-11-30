import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import WishlistSection from "../components/WishlistSection";
import StorySection from "../components/StorySection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-[#fafaf7]">
      <Hero />
      <Stats />
      <WishlistSection />
      <StorySection />
      <CTASection />
      <Footer />
    </div>
  );
}