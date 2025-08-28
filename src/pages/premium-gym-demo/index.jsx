import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MembershipSection from './components/MembershipSection';
import AmenitiesSection from './components/AmenitiesSection';
import PersonalServicesSection from './components/PersonalServicesSection';
import EventsSection from './components/EventsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const PremiumGymDemo = () => {
  return (
    <>
      <Helmet>
        <title>Premium Elite Fitness - Exclusive Luxury Gym Experience | DDK TECH Showcase</title>
        <meta 
          name="description" 
          content="Experience the pinnacle of luxury fitness at Premium Elite. Exclusive memberships, world-class amenities, and personalized service for discerning professionals. Limited to 150 members worldwide." 
        />
        <meta name="keywords" content="luxury gym, premium fitness, exclusive membership, personal training, spa services, executive wellness, Manhattan gym, high-end fitness" />
        <meta property="og:title" content="Premium Elite Fitness - Exclusive Luxury Gym Experience" />
        <meta property="og:description" content="The pinnacle of luxury fitness experiences. Where exclusivity meets excellence in an environment designed for the discerning few." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/premium-gym-demo" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <Header />
        
        <main>
          <HeroSection />
          <MembershipSection />
          <AmenitiesSection />
          <PersonalServicesSection />
          <EventsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PremiumGymDemo;