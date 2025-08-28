import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AmenitiesSection = () => {
  const amenities = [
    {
      id: 1,
      title: 'Private Training Suites',
      description: 'Exclusive one-on-one training spaces with premium equipment and personalized climate control.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Dumbbell',
      features: ['Personal Equipment Setup', 'Climate Control', 'Sound System', 'Privacy Glass']
    },
    {
      id: 2,
      title: 'Luxury Spa & Recovery',
      description: 'Full-service spa with massage therapy, cryotherapy, and infrared sauna facilities.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Heart',
      features: ['Massage Therapy', 'Cryotherapy', 'Infrared Sauna', 'Float Tanks']
    },
    {
      id: 3,
      title: 'Executive Lounge',
      description: 'Members-only lounge with premium refreshments, business center, and networking spaces.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Coffee',
      features: ['Premium Refreshments', 'Business Center', 'Meeting Rooms', 'Concierge Service']
    },
    {
      id: 4,
      title: 'Nutrition Center',
      description: 'On-site nutritionists and custom meal preparation with organic, locally-sourced ingredients.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Apple',
      features: ['Personal Nutritionist', 'Custom Meal Plans', 'Organic Ingredients', 'Supplement Bar']
    },
    {
      id: 5,
      title: 'Aquatic Center',
      description: 'Olympic-sized pool with private lanes, underwater treadmills, and aqua therapy programs.',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Waves',
      features: ['Olympic Pool', 'Private Lanes', 'Underwater Treadmills', 'Aqua Therapy']
    },
    {
      id: 6,
      title: 'Technology Integration',
      description: 'AI-powered fitness tracking, virtual reality workouts, and biometric health monitoring.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: 'Smartphone',
      features: ['AI Fitness Tracking', 'VR Workouts', 'Biometric Monitoring', 'Smart Equipment']
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-gray-900">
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
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            World-Class
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500"> Amenities</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Every detail crafted for the ultimate luxury fitness experience. From private training suites to cutting-edge recovery technology.
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {amenities?.map((amenity, index) => (
            <motion.div
              key={amenity?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={amenity?.image}
                    alt={amenity?.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full flex items-center justify-center">
                    <Icon name={amenity?.icon} size={24} className="text-gray-900" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 
                    className="text-2xl font-bold text-white mb-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {amenity?.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {amenity?.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3">
                    {amenity?.features?.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <Icon name="Check" size={16} className="text-amber-400 flex-shrink-0" />
                        <span className="text-sm text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Services CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-amber-400 to-amber-500 rounded-3xl p-12">
            <h3 
              className="text-4xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Experience Luxury Fitness
            </h3>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Schedule a private tour to experience our world-class amenities firsthand. See why we're the choice of discerning fitness enthusiasts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-300">
                Schedule Private Tour
              </button>
              <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300">
                View Virtual Tour
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AmenitiesSection;