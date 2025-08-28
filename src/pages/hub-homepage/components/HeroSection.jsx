import React, { useState, useEffect } from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import DemoModal from './DemoModal';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const demoPreviewData = [
    {
      id: 1,
      name: "Modern Gym",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
      description: "Contemporary fitness center with premium positioning"
    },
    {
      id: 2,
      name: "Yoga Studio",
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?w=800&h=600&fit=crop&q=80",
      description: "Mindful wellness space with serene design"
    },
    {
      id: 3,
      name: "CrossFit Club",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
      description: "High-energy community-focused training facility"
    },
    {
      id: 4,
      name: "Personal Trainer",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop&q=80",
      description: "Individual expertise and personalized service"
    },
    {
      id: 5,
      name: "Premium Gym",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?w=800&h=600&fit=crop&q=80",
      description: "Luxury fitness experience with exclusive positioning"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % demoPreviewData?.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Normal behavior for demo modal state

  const openDemoModal = () => {
    setIsDemoModalOpen(true);
  };
  const closeDemoModal = () => setIsDemoModalOpen(false);

  // Normal behavior for demo modal state

  return (
    <>
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-24 pb-16 overflow-hidden">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Icon name="Zap" size={16} />
                  <span>Fitness Industry Specialists</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Transform Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    Fitness Business
                  </span>
                  Digital Presence
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  Discover how DDK TECH creates stunning, conversion-focused websites that help fitness businesses grow. Explore our portfolio of 10 specialized gym website demos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={openDemoModal}
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors"
                >
                  <Icon name="Play" size={18} className="mr-2" />
                  DEMO
                </button>
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Get Free Consultation
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Fitness Websites</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">300%</div>
                  <div className="text-sm text-gray-600">Avg. Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>

            {/* Right Content - Demo Preview Carousel */}
            <div className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                {demoPreviewData?.map((demo, index) => (
                  <div
                    key={demo?.id}
                    className={`absolute inset-0 transition-all duration-1000 ${
                      index === currentSlide 
                        ? 'opacity-100 transform translate-x-0' 
                        : index < currentSlide 
                          ? 'opacity-0 transform -translate-x-full'
                          : 'opacity-0 transform translate-x-full'
                    }`}
                  >
                    <Image
                      src={demo?.image}
                      alt={demo?.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{demo?.name}</h3>
                      <p className="text-white/90">{demo?.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center space-x-2 mt-6">
                {demoPreviewData?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-primary scale-125' :'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900">+150%</div>
                    <div className="text-xs text-gray-600">Member Growth</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={closeDemoModal} 
      />
    </>
  );
};

export default HeroSection;