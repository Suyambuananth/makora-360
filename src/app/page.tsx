import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverviewSection } from "@/components/home/ServicesOverviewSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { PopularCreationsSection } from "@/components/home/PopularCreationsSection";
import {
  CustomOrderCTASection,
  WhyChooseSection,
} from "@/components/home/WhyChooseAndCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverviewSection />
      <FeaturedProductsSection />
      <PopularCreationsSection />
      <WhyChooseSection />
      <CustomOrderCTASection />
    </>
  );
}
