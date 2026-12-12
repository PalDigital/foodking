import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { CategorySection } from '../components/CategorySection';
import { BrandPartners } from '../components/BrandPartners';
import { ProductGrid } from '../components/ProductGrid';
import { SpecialOffers } from '../components/SpecialOffers';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { AboutSection } from '../components/AboutSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ReservationForm } from '../components/ReservationForm';
import { Newsletter } from '../components/Newsletter';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSlider />
      <CategorySection />
      <BrandPartners />
      <ProductGrid />
      <SpecialOffers />
      <WhyChooseUs />
      <AboutSection />
      <TestimonialsSection />
      <ReservationForm />
      <Newsletter />
    </>
  );
};
