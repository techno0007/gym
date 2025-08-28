import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Jennifer Martinez',
      age: 32,
      occupation: 'Marketing Manager',
      memberSince: 'January 2023',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      testimonial: `FitCore has completely transformed my approach to fitness. The trainers are incredibly knowledgeable and supportive, and the facilities are top-notch. I've lost 25 pounds and gained so much confidence. The community here is amazing - everyone supports each other's goals.`,
      achievement: 'Lost 25 lbs in 6 months',
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      },
      favoriteClass: 'HIIT Blast',
      goals: ['Weight Loss', 'Strength Building', 'Confidence']
    },
    {
      id: 2,
      name: 'Michael Chen',
      age: 28,
      occupation: 'Software Engineer',
      memberSince: 'March 2023',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      testimonial: `As someone who works long hours at a desk, FitCore has been a game-changer for my health and energy levels. The functional training area is fantastic, and the trainers helped me correct years of poor posture. I feel stronger and more energetic than ever.`,
      achievement: 'Improved posture & gained 15 lbs muscle',
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      },
      favoriteClass: 'Functional Training',
      goals: ['Muscle Gain', 'Posture Correction', 'Energy']
    },
    {
      id: 3,
      name: 'Sarah Thompson',
      age: 45,
      occupation: 'Teacher',
      memberSince: 'September 2022',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      testimonial: `I was intimidated to start working out at 45, but the staff at FitCore made me feel welcome from day one. The yoga classes have improved my flexibility and reduced my back pain significantly. I've also made wonderful friends here. It's become my second home.`,
      achievement: 'Eliminated chronic back pain',
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        after: 'https://images.unsplash.com/photo-1506629905607-d5b4c8b7e0c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      },
      favoriteClass: 'Power Yoga Flow',
      goals: ['Pain Relief', 'Flexibility', 'Wellness']
    },
    {
      id: 4,
      name: 'David Rodriguez',
      age: 35,
      occupation: 'Business Owner',
      memberSince: 'June 2022',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      testimonial: `Running a business is stressful, but my workouts at FitCore are my stress relief. The strength training program has helped me build muscle and the recovery suite is perfect for unwinding. The 24/7 access means I can work out on my schedule.`,
      achievement: 'Reduced stress & built lean muscle',
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      },
      favoriteClass: 'Strength & Conditioning',
      goals: ['Stress Relief', 'Muscle Building', 'Flexibility']
    },
    {
      id: 5,
      name: 'Amanda Foster',
      age: 29,
      occupation: 'Nurse',
      memberSince: 'November 2022',
      image: 'https://images.unsplash.com/photo-1506629905607-d5b4c8b7e0c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      testimonial: `Working 12-hour shifts as a nurse is exhausting, but FitCore has given me the energy and strength I need. The variety of classes keeps things interesting, and the trainers understand my irregular schedule. I've never felt stronger or more confident.`,achievement: 'Increased energy & endurance',
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1506629905607-d5b4c8b7e0c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',after: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      },
      favoriteClass: 'Cardio Burn',
      goals: ['Endurance', 'Energy', 'Strength']
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials?.length - 1 ? 0 : prev + 1
      );
    }, 8000);

    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials?.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials?.length - 1 : prev - 1
    );
  };

  const current = testimonials?.[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Success
            <span className="text-orange-400"> Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real transformations from real people. See how FitCore has helped our members achieve their fitness goals and transform their lives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial Content */}
          <div className="order-2 lg:order-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(current?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg leading-relaxed mb-6 text-gray-100">
                "{current?.testimonial}"
              </blockquote>

              {/* Member Info */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-400">
                  <Image
                    src={current?.image}
                    alt={current?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{current?.name}</h4>
                  <p className="text-orange-300">{current?.occupation}, {current?.age}</p>
                  <p className="text-gray-400 text-sm">Member since {current?.memberSince}</p>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Icon name="Trophy" size={24} className="text-white" />
                  <div>
                    <h5 className="font-semibold text-white">Achievement Unlocked</h5>
                    <p className="text-orange-100">{current?.achievement}</p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h6 className="font-semibold text-orange-300 mb-2">Favorite Class</h6>
                  <p className="text-gray-300">{current?.favoriteClass}</p>
                </div>
                <div>
                  <h6 className="font-semibold text-orange-300 mb-2">Goals Achieved</h6>
                  <div className="flex flex-wrap gap-1">
                    {current?.goals?.map((goal, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-white/20 rounded-full text-xs text-gray-200"
                      >
                        {goal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Icon name="ChevronLeft" size={24} />
              </button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial
                        ? 'bg-orange-400' :'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Icon name="ChevronRight" size={24} />
              </button>
            </div>
          </div>

          {/* Before/After Images */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Before Image */}
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <Image
                      src={current?.beforeAfter?.before}
                      alt={`${current?.name} - Before`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Before
                  </div>
                </div>

                {/* After Image */}
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <Image
                      src={current?.beforeAfter?.after}
                      alt={`${current?.name} - After`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    After
                  </div>
                </div>
              </div>

              {/* Transformation Arrow */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Icon name="ArrowRight" size={24} className="text-white" />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-orange-400 mb-1">500+</div>
                <div className="text-sm text-gray-300">Success Stories</div>
              </div>
              <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-orange-400 mb-1">4.9</div>
                <div className="text-sm text-gray-300">Average Rating</div>
              </div>
              <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-orange-400 mb-1">95%</div>
                <div className="text-sm text-gray-300">Goal Achievement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;