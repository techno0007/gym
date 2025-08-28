import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ClassSchedule from './components/ClassSchedule';
import TeacherProfiles from './components/TeacherProfiles';
import WorkshopsSection from './components/WorkshopsSection';
import RetreatSection from './components/RetreatSection';
import BookingSystem from './components/BookingSystem';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

const YogaStudioDemo = () => {
  return (
    <>
      <Helmet>
        <title>Serenity Yoga Studio - Find Your Inner Balance | DDK TECH Showcase</title>
        <meta name="description" content="Experience tranquility at Serenity Yoga Studio. Join our mindful community for transformative yoga classes, workshops, and retreats. All levels welcome." />
        <meta name="keywords" content="yoga studio, meditation, mindfulness, wellness, yoga classes, retreats, workshops, inner peace, balance" />
        <meta property="og:title" content="Serenity Yoga Studio - Find Your Inner Balance" />
        <meta property="og:description" content="Discover peace, strength, and mindfulness through authentic yoga practice in a nurturing community environment." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="/yoga-studio-demo" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <Header />
        
        <main>
          <HeroSection />
          <ClassSchedule />
          <TeacherProfiles />
          <WorkshopsSection />
          <RetreatSection />
          <BookingSystem />
          <BlogSection />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default YogaStudioDemo;