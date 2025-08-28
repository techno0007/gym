import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';

// Lazy load heavy components for better performance
const HeroSection = lazy(() => import('./components/HeroSection'));
const WODSection = lazy(() => import('./components/WODSection'));
const CoachesSection = lazy(() => import('./components/CoachesSection'));
const CommunitySection = lazy(() => import('./components/CommunitySection'));
const MembershipSection = lazy(() => import('./components/MembershipSection'));
const InteractiveSection = lazy(() => import('./components/InteractiveSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

// Loading fallback component
const ComponentLoader = ({ children, className = "" }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`}>
    {children}
  </div>
);

const CrossFitClubDemo = () => {
  return (
    <>
      <Helmet>
        <title>Forge CrossFit - Elite Fitness Community | DDK TECH Showcase</title>
        <meta name="description" content="Experience the intensity of CrossFit at Forge - where ordinary people become extraordinary athletes. Join our elite fitness community and forge your strongest self." />
        <meta name="keywords" content="CrossFit, fitness, strength training, community, WOD, elite fitness, gym, DDK TECH" />
        <meta property="og:title" content="Forge CrossFit - Elite Fitness Community" />
        <meta property="og:description" content="Push beyond your limits with our high-energy CrossFit community. Expert coaching, daily WODs, and a family that grows stronger together." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/cross-fit-club-demo" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/src/styles/tailwind.css" as="style" onLoad="this.rel='stylesheet'" />
        <link rel="preload" href="/src/styles/index.css" as="style" onLoad="this.rel='stylesheet'" />
        
        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="//images.pexels.com" />
        <link rel="dns-prefetch" href="//static.rocket.new" />
      </Helmet>
      
      <div className="min-h-screen bg-black">
        <Header />
        
        <main>
          {/* Hero section loads immediately */}
          <Suspense fallback={<ComponentLoader className="h-screen" />}>
            <HeroSection />
          </Suspense>
          
          {/* Other sections load lazily */}
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <WODSection />
          </Suspense>
          
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <CoachesSection />
          </Suspense>
          
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <CommunitySection />
          </Suspense>
          
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <MembershipSection />
          </Suspense>
          
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <InteractiveSection />
          </Suspense>
          
          <Suspense fallback={<ComponentLoader className="h-96 my-8" />}>
            <ContactSection />
          </Suspense>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 border-t border-gray-800 py-12">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                    <span className="text-white font-black text-lg">F</span>
                  </div>
                  <div>
                    <div className="text-white font-black text-xl">FORGE</div>
                    <div className="text-red-500 text-xs font-bold">CROSSFIT</div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Where ordinary people become extraordinary athletes. Join the strongest community in fitness.
                </p>
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
                    <span className="text-white text-xs font-bold">f</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
                    <span className="text-white text-xs font-bold">ig</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
                    <span className="text-white text-xs font-bold">yt</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#wod" className="text-gray-400 hover:text-red-500 transition-colors">Daily WOD</a></li>
                  <li><a href="#coaches" className="text-gray-400 hover:text-red-500 transition-colors">Our Coaches</a></li>
                  <li><a href="#membership" className="text-gray-400 hover:text-red-500 transition-colors">Membership</a></li>
                  <li><a href="#community" className="text-gray-400 hover:text-red-500 transition-colors">Community</a></li>
                  <li><a href="#contact" className="text-gray-400 hover:text-red-500 transition-colors">Contact</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-4">Programs</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors">CrossFit Classes</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors">Personal Training</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors">Competition Prep</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors">Nutrition Coaching</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors">Open Gym</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-4">Contact Info</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>1247 Forge Street<br />CrossFit District, CF 12345</p>
                  <p>(555) 123-FORGE</p>
                  <p>info@forgecrossfit.com</p>
                  <div className="pt-2">
                    <p className="text-white font-medium">Hours:</p>
                    <p>Mon-Fri: 5AM-10PM</p>
                    <p>Sat-Sun: 7AM-8PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">
                © {new Date()?.getFullYear()} Forge CrossFit. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-500 hover:text-red-500 text-sm transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-500 hover:text-red-500 text-sm transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-500 hover:text-red-500 text-sm transition-colors">Waiver</a>
              </div>
            </div>
            
            {/* DDK TECH Attribution */}
            <div className="text-center mt-8 pt-8 border-t border-gray-800">
              <p className="text-gray-600 text-xs">
                Website designed and developed by{' '}
                <span className="text-red-500 font-bold">DDK TECH</span>
                {' '}• Showcasing premium fitness industry web solutions
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default CrossFitClubDemo;