import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalServicesSection = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: 'Elite Personal Training',
      subtitle: 'World-Class Trainers',
      description: 'Work with certified trainers who have trained Olympic athletes and celebrities. Personalized programs designed for your specific goals and lifestyle.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'User',
      features: [
        'Olympic-level certified trainers',
        'Personalized workout programs',
        'Nutrition and lifestyle coaching',
        'Progress tracking and analytics',
        'Flexible scheduling 24/7',
        'In-home training available'
      ],
      price: 'From $300/session',
      duration: '60-90 minutes'
    },
    {
      id: 2,
      title: 'Therapeutic Massage',
      subtitle: 'Recovery & Wellness',
      description: 'Licensed massage therapists specializing in sports recovery, deep tissue work, and relaxation techniques to optimize your performance and recovery.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Heart',
      features: [
        'Sports recovery massage',
        'Deep tissue therapy',
        'Lymphatic drainage',
        'Hot stone treatments',
        'Aromatherapy sessions',
        'Couples massage suites'
      ],
      price: 'From $250/session',
      duration: '60-120 minutes'
    },
    {
      id: 3,
      title: 'Custom Nutrition Planning',
      subtitle: 'Personalized Nutrition',
      description: 'Work with registered dietitians to create meal plans tailored to your fitness goals, dietary preferences, and lifestyle requirements.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Apple',
      features: [
        'Registered dietitian consultation',
        'Custom meal planning',
        'Supplement recommendations',
        'Grocery shopping assistance',
        'Meal prep coordination',
        'Regular progress reviews'
      ],
      price: 'From $200/consultation',
      duration: '45-60 minutes'
    },
    {
      id: 4,
      title: 'Executive Health Program',
      subtitle: 'Comprehensive Wellness',
      description: 'Complete health assessment and ongoing monitoring program designed for busy executives who demand the highest level of health optimization.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Activity',
      features: [
        'Comprehensive health screening',
        'Biometric monitoring',
        'Stress management coaching',
        'Sleep optimization',
        'Executive fitness programs',
        'Quarterly health reviews'
      ],
      price: 'From $1,500/month',
      duration: 'Ongoing program'
    }
  ];

  const trainers = [
    {
      name: 'Marcus Thompson',
      specialty: 'Olympic Strength Coach',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      credentials: ['CSCS', 'Olympic Weightlifting', 'Nutrition Specialist']
    },
    {
      name: 'Dr. Sarah Chen',
      specialty: 'Sports Medicine & Recovery',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9c5e8e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      credentials: ['MD Sports Medicine', 'Physical Therapy', 'Massage Therapy']
    },
    {
      name: 'James Rodriguez',
      specialty: 'Performance Nutrition',
      experience: '10+ years',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      credentials: ['RD', 'Sports Nutrition', 'Metabolic Specialist']
    }
  ];

  return (
    <section id="personal-services" className="py-24 bg-gradient-to-b from-white to-gray-50">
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
            Personal
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Dedicated professionals committed to your success. Every service is tailored to your individual needs and delivered with the highest standards of excellence.
          </p>
        </motion.div>

        {/* Services Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center mb-12 space-x-2 space-y-2"
        >
          {services?.map((service, index) => (
            <button
              key={service?.id}
              onClick={() => setActiveService(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeService === index
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 shadow-lg'
                  : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {service?.title}
            </button>
          ))}
        </motion.div>

        {/* Active Service Display */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-96 lg:h-auto overflow-hidden">
              <Image
                src={services?.[activeService]?.image}
                alt={services?.[activeService]?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-transparent"></div>
              
              {/* Price Badge */}
              <div className="absolute top-6 left-6 bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 px-4 py-2 rounded-full font-semibold">
                {services?.[activeService]?.price}
              </div>
            </div>

            {/* Content */}
            <div className="p-12">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full flex items-center justify-center">
                  <Icon name={services?.[activeService]?.icon} size={24} className="text-gray-900" />
                </div>
                <div>
                  <h3 
                    className="text-3xl font-bold text-gray-900"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {services?.[activeService]?.title}
                  </h3>
                  <p className="text-amber-600 font-semibold">{services?.[activeService]?.subtitle}</p>
                </div>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                {services?.[activeService]?.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {services?.[activeService]?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Icon name="Check" size={20} className="text-amber-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Duration & CTA */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  <Icon name="Clock" size={16} className="inline mr-2" />
                  {services?.[activeService]?.duration}
                </div>
                <Button
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-gray-900 font-semibold"
                >
                  Book Consultation
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Expert Team */}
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
            Meet Our Expert Team
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers?.map((trainer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <Image
                    src={trainer?.image}
                    alt={trainer?.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute inset-0 rounded-full ring-4 ring-amber-400/20"></div>
                </div>

                <h4 className="text-xl font-bold text-gray-900 mb-2">{trainer?.name}</h4>
                <p className="text-amber-600 font-semibold mb-2">{trainer?.specialty}</p>
                <p className="text-gray-500 text-sm mb-4">{trainer?.experience}</p>

                <div className="flex flex-wrap justify-center gap-2">
                  {trainer?.credentials?.map((credential, credIndex) => (
                    <span
                      key={credIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {credential}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalServicesSection;