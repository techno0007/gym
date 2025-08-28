import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Optimized images with smaller sizes and better compression
  const heroSlides = useMemo(() => [
    {
      id: 1,
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop&q=80",
      title: "FORGE ELITE FITNESS",
      subtitle: "Push Beyond Your Limits",
      description: "Join the strongest community in fitness. Every rep counts, every second matters."
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop&q=80",
      title: "UNLEASH YOUR BEAST",
      subtitle: "Train Like a Champion",
      description: "Where ordinary people become extraordinary athletes through dedication and grit."
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop&q=80",
      title: "COMMUNITY STRENGTH",
      subtitle: "Together We Rise",
      description: "More than a gym - we're a family that pushes each other to greatness."
    }
  ], []);

  // Memoized slide change function
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, [heroSlides.length]);

  // Optimized timer with useCallback
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Simplified animations for better performance
  const slideVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background Slides - Optimized with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <Image
            src={heroSlides[currentSlide]?.image}
            alt={heroSlides[currentSlide]?.title}
            className="w-full h-full object-cover"
            loading="eager"
            placeholder=""
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <motion.div
              key={currentSlide}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <motion.h1 
                className="text-5xl lg:text-7xl font-black text-white mb-4 tracking-tight"
                variants={contentVariants}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                {heroSlides[currentSlide]?.title}
              </motion.h1>
              
              <motion.h2 
                className="text-2xl lg:text-3xl font-bold text-red-500 mb-6"
                variants={contentVariants}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                {heroSlides[currentSlide]?.subtitle}
              </motion.h2>
              
              <motion.p 
                className="text-xl text-gray-300 mb-8 max-w-2xl"
                variants={contentVariants}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {heroSlides[currentSlide]?.description}
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                variants={contentVariants}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Button 
                  variant="default" 
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 text-lg"
                  iconName="Zap"
                  iconPosition="right"
                >
                  START YOUR JOURNEY
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-black font-bold px-8 py-4 text-lg"
                  iconName="Play"
                  iconPosition="left"
                >
                  WATCH WORKOUTS
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation Controls - Simplified animations */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex items-center space-x-4">
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-200"
            aria-label="Previous slide"
          >
            <Icon name="ChevronLeft" size={24} color="white" />
          </button>
          
          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-red-500' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          
          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-200"
            aria-label="Next slide"
          >
            <Icon name="ChevronRight" size={24} color="white" />
          </button>
        </div>
      </div>

      {/* Scroll Indicator - Simplified animation */}
      <motion.div 
        className="absolute bottom-8 right-8 z-30"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center text-white">
          <span className="text-sm font-medium mb-2">SCROLL</span>
          <Icon name="ChevronDown" size={20} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;