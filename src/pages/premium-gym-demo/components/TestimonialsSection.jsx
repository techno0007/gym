import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Alexandra Sterling',
      title: 'CEO, Sterling Enterprises',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9c5e8e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      quote: `The level of service and attention to detail at this facility is unmatched. Every aspect of my fitness journey is meticulously planned and executed. It's not just a gym—it's a lifestyle transformation.`,
      rating: 5,
      results: 'Lost 25 lbs, Gained executive confidence',
      memberSince: '2022'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      title: 'Orthopedic Surgeon',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      quote: `As a surgeon, I understand the importance of precision and excellence. This facility delivers both in every interaction. The personal training and recovery services have enhanced my performance both professionally and personally.`,
      rating: 5,
      results: 'Improved surgical stamina, Better work-life balance',
      memberSince: '2021'
    },
    {
      id: 3,
      name: 'Sarah Williams',
      title: 'Investment Banking Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      quote: `The exclusive environment and world-class amenities make this the perfect sanctuary from my demanding career. The networking opportunities alone have been invaluable, not to mention the incredible fitness results.`,
      rating: 5,
      results: 'Marathon completion, Expanded professional network',
      memberSince: '2023'
    },
    {
      id: 4,
      name: 'James Rodriguez',
      title: 'Tech Entrepreneur',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      quote: `The technology integration and data-driven approach to fitness perfectly aligns with my analytical mindset. The personalized programs and exclusive access have transformed how I approach health and performance.`,
      rating: 5,
      results: 'Optimized sleep patterns, Increased energy levels',
      memberSince: '2022'
    },
    {
      id: 5,
      name: 'Victoria Hamilton',
      title: 'Supreme Court Justice',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      quote: `Privacy and discretion are paramount in my profession. This facility provides an environment where I can focus on my health without any concerns. The staff's professionalism is exemplary.`,rating: 5,results: 'Stress management mastery, Enhanced mental clarity',memberSince: '2020'
    }
  ];

  const partnerships = [
    {
      name: 'Rolex',
      logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      description: 'Official timepiece partner'
    },
    {
      name: 'Tesla',
      logo: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      description: 'Exclusive charging stations'
    },
    {
      name: 'Four Seasons',
      logo: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      description: 'Hospitality excellence partner'
    },
    {
      name: 'Michelin',
      logo: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      description: 'Culinary experience partner'
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Member
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> Excellence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hear from distinguished members who have experienced the transformative power of our exclusive fitness environment.
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div
          key={activeTestimonial}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-16"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-96 lg:h-auto overflow-hidden">
              <Image
                src={testimonials?.[activeTestimonial]?.image}
                alt={testimonials?.[activeTestimonial]?.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-transparent"></div>
              
              {/* Member Since Badge */}
              <div className="absolute top-6 left-6 bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 px-4 py-2 rounded-full font-semibold text-sm">
                Member Since {testimonials?.[activeTestimonial]?.memberSince}
              </div>
            </div>

            {/* Content */}
            <div className="p-12 flex flex-col justify-center">
              {/* Quote */}
              <div className="mb-8">
                <Icon name="Quote" size={48} className="text-amber-400 mb-6" />
                <blockquote className="text-xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials?.[activeTestimonial]?.quote}"
                </blockquote>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonials?.[activeTestimonial]?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={20} className="text-amber-400 fill-current" />
                ))}
              </div>

              {/* Member Info */}
              <div className="mb-6">
                <h4 
                  className="text-2xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {testimonials?.[activeTestimonial]?.name}
                </h4>
                <p className="text-amber-600 font-semibold mb-4">
                  {testimonials?.[activeTestimonial]?.title}
                </p>
                <p className="text-gray-600 font-medium">
                  Results: {testimonials?.[activeTestimonial]?.results}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  {testimonials?.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === activeTestimonial
                          ? 'bg-amber-400 w-8' :'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={prevTestimonial}
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon name="ChevronLeft" size={20} className="text-gray-600" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-12 h-12 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 rounded-full flex items-center justify-center transition-all duration-300"
                  >
                    <Icon name="ChevronRight" size={20} className="text-gray-900" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Luxury Partnerships */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 
            className="text-4xl font-bold text-gray-900 mb-12"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Luxury Brand Partnerships
          </h3>

          <div className="grid md:grid-cols-4 gap-8">
            {partnerships?.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={partner?.logo}
                    alt={partner?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{partner?.name}</h4>
                <p className="text-gray-600 text-sm">{partner?.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-gray-900 rounded-2xl"
          >
            <p className="text-xl text-gray-300 italic">
              "Excellence recognizes excellence. Our partnerships with the world's most prestigious brands reflect our commitment to providing an unparalleled luxury fitness experience."
            </p>
            <p className="text-amber-400 font-semibold mt-4">— Executive Director</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;