import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import SuccessStoriesSection from './components/SuccessStoriesSection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import ResourcesSection from './components/ResourcesSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const PersonalTrainerDemo = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <SuccessStoriesSection />
        <AboutSection />
        <BookingSection />
        <ResourcesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default PersonalTrainerDemo;