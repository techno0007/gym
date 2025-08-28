import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 to-amber-50">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg"
          alt="Peaceful yoga practice in natural setting"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-amber-900/20"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-green-200/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-24 h-24 bg-amber-200/20 rounded-full blur-lg animate-pulse animation-delay-400"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-green-300/30 rounded-full blur-md animate-pulse animation-delay-600"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-6 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-white/90 text-green-700 text-sm font-medium rounded-full shadow-lg backdrop-blur-sm">
            Welcome to Serenity Yoga Studio
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight animate-fade-in animation-delay-200">
          Find Your
          <span className="block text-amber-200 italic">Inner Balance</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in animation-delay-400">
          Discover peace, strength, and mindfulness through our authentic yoga practice in a nurturing community environment.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in animation-delay-600">
          <Button 
            variant="default" 
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg shadow-elevation"
            iconName="Calendar"
            iconPosition="left"
            iconSize={20}
          >
            Book Your Class
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white text-white hover:bg-white hover:text-green-700 px-8 py-4 text-lg backdrop-blur-sm"
            iconName="Play"
            iconPosition="left"
            iconSize={20}
          >
            Watch Introduction
          </Button>
        </div>
        
        <div className="mt-12 flex justify-center items-center space-x-8 text-white/80 animate-fade-in animation-delay-600">
          <div className="text-center">
            <div className="text-2xl font-bold">500+</div>
            <div className="text-sm">Happy Students</div>
          </div>
          <div className="w-px h-12 bg-white/30"></div>
          <div className="text-center">
            <div className="text-2xl font-bold">8</div>
            <div className="text-sm">Expert Teachers</div>
          </div>
          <div className="w-px h-12 bg-white/30"></div>
          <div className="text-center">
            <div className="text-2xl font-bold">15+</div>
            <div className="text-sm">Class Types</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;