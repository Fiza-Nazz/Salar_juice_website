import HeroSection from "@/components/HeroSection";
import BrandIntro from "@/components/BrandIntro";
import ProductShowcase from "@/components/ProductShowcase";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductGallery from "@/components/ProductGallery";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandIntro />
      <ProductShowcase />
      <FeaturedCarousel />
      <ProcessSection />
      <WhyChooseUs />
      <ProductGallery />
      <Testimonials />
      <CTASection />
    </>
  );
}
