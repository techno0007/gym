import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MembershipSection from './components/MembershipSection';
import ClassSchedule from './components/ClassSchedule';
import TrainerProfiles from './components/TrainerProfiles';
import FacilitiesShowcase from './components/FacilitiesShowcase';
import TestimonialsSection from './components/TestimonialsSection';
import InteractiveTools from './components/InteractiveTools';
import Footer from './components/Footer';

const ModernGymDemo = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MembershipSection />
        <ClassSchedule />
        <TrainerProfiles />
        <FacilitiesShowcase />
        <TestimonialsSection />
        <InteractiveTools />
      </main>
      <Footer />
    </div>
  );
};

export default ModernGymDemo;