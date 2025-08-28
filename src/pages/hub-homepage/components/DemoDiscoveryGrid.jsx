import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DemoDiscoveryGrid = () => {
  const [hoveredDemo, setHoveredDemo] = useState(null);

  const demoData = [
    {
      id: 1,
      name: "Modern Gym",
      route: "/modern-gym-demo",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      icon: "Dumbbell",
      description: "Contemporary fitness center with premium positioning and cutting-edge equipment",
      features: ["Premium Equipment", "Personal Training", "Group Classes", "Nutrition Plans"],
      color: "primary",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 2,
      name: "Yoga Studio",
      route: "/yoga-studio-demo",
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?w=600&h=400&fit=crop",
      icon: "Heart",
      description: "Mindful wellness space with serene design and holistic approach",
      features: ["Meditation Classes", "Wellness Programs", "Retreat Packages", "Mindfulness Training"],
      color: "success",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      id: 3,
      name: "CrossFit Club",
      route: "/cross-fit-club-demo",
      image: "https://images.pixabay.com/photo/2017/08/07/14/02/man-2604149_1280.jpg?w=600&h=400&fit=crop",
      icon: "Zap",
      description: "High-energy community-focused training facility with competitive programs",
      features: ["WOD Programs", "Competition Training", "Community Events", "Performance Tracking"],
      color: "conversion",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 4,
      name: "Personal Trainer",
      route: "/personal-trainer-demo",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
      icon: "User",
      description: "Individual expertise and personalized service showcase for fitness professionals",
      features: ["1-on-1 Training", "Custom Programs", "Nutrition Coaching", "Progress Tracking"],
      color: "secondary",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      id: 5,
      name: "Premium Gym",
      route: "/premium-gym-demo",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?w=600&h=400&fit=crop",
      icon: "Crown",
      description: "Luxury fitness experience with exclusive positioning and VIP amenities",
      features: ["VIP Amenities", "Concierge Service", "Exclusive Classes", "Luxury Facilities"],
      color: "warning",
      gradient: "from-amber-500 to-yellow-600"
    },
    {
      id: 6,
      name: "Women\'s Fitness",
      route: "#",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
      icon: "Users",
      description: "Empowering, supportive women-centric environment with specialized programs",
      features: ["Women-Only Classes", "Prenatal Fitness", "Body Confidence", "Community Support"],
      color: "error",
      gradient: "from-pink-500 to-rose-600",
      comingSoon: true
    },
    {
      id: 7,
      name: "Boxing Club",
      route: "#",
      image: "https://images.pexels.com/photos/4761663/pexels-photo-4761663.jpeg?w=600&h=400&fit=crop",
      icon: "Shield",
      description: "Intense, discipline-focused combat sports facility with professional training",
      features: ["Boxing Training", "Self Defense", "Competition Prep", "Strength Building"],
      color: "destructive",
      gradient: "from-red-600 to-red-800",
      comingSoon: true
    },
    {
      id: 8,
      name: "Kids Fitness",
      route: "#",
      image: "https://images.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg?w=600&h=400&fit=crop",
      icon: "Baby",
      description: "Playful, safe, development-focused children's programs with fun activities",
      features: ["Age-Appropriate Programs", "Motor Skills", "Team Sports", "Fun Activities"],
      color: "trust",
      gradient: "from-cyan-500 to-blue-600",
      comingSoon: true
    },
    {
      id: 9,
      name: "Budget Gym",
      route: "#",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      icon: "TrendingUp",
      description: "Accessible, no-frills fitness solution with essential equipment and services",
      features: ["Affordable Rates", "Basic Equipment", "Flexible Hours", "No Contracts"],
      color: "growth",
      gradient: "from-emerald-600 to-green-700",
      comingSoon: true
    },
    {
      id: 10,
      name: "Zumba Dance",
      route: "#",
      image: "https://images.pexels.com/photos/3775593/pexels-photo-3775593.jpeg?w=600&h=400&fit=crop",
      icon: "Music",
      description: "Vibrant, rhythm-based fitness celebration with energetic dance workouts",
      features: ["Dance Workouts", "Latin Rhythms", "Group Energy", "Fun Atmosphere"],
      color: "accent",
      gradient: "from-purple-500 to-pink-600",
      comingSoon: true
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Grid3X3" size={16} />
            <span>Demo Gallery</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Explore Our Fitness Website Demos
          </h2>
          <p className="text-xl text-gray-600">
            Discover specialized website designs for every type of fitness business. Each demo showcases industry-specific features and proven conversion strategies.
          </p>
        </div>

        {/* Demo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {demoData?.map((demo) => (
            <div
              key={demo?.id}
              className="group relative"
              onMouseEnter={() => setHoveredDemo(demo?.id)}
              onMouseLeave={() => setHoveredDemo(null)}
            >
              {demo?.comingSoon ? (
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 opacity-75 cursor-not-allowed">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={demo?.image}
                      alt={demo?.name}
                      className="w-full h-full object-cover filter grayscale"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2">
                        <span className="text-sm font-semibold text-gray-900">Coming Soon</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gray-100`}>
                        <Icon name={demo?.icon} size={20} color="gray" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-500">{demo?.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{demo?.description}</p>
                  </div>
                </div>
              ) : (
                <Link to={demo?.route} className="block">
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-gray-300 group-hover:transform group-hover:scale-105">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={demo?.image}
                        alt={demo?.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${demo?.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300`}></div>
                      
                      {/* Hover Features */}
                      <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                        hoveredDemo === demo?.id ? 'translate-y-0' : 'translate-y-4'
                      }`}>
                        <div className="text-center text-white space-y-2">
                          <Icon name="Eye" size={24} />
                          <p className="text-sm font-medium">View Demo</p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${demo?.color}/10`}>
                          <Icon name={demo?.icon} size={20} color={`var(--color-${demo?.color})`} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors duration-200">
                          {demo?.name}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                        {demo?.description}
                      </p>

                      {/* Features - Show on Hover */}
                      <div className={`space-y-2 transition-all duration-300 ${
                        hoveredDemo === demo?.id ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
                      } overflow-hidden`}>
                        {demo?.features?.slice(0, 3)?.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className={`w-4 h-4 rounded-full bg-${demo?.color}/20 flex items-center justify-center`}>
                              <Icon name="Check" size={10} color={`var(--color-${demo?.color})`} />
                            </div>
                            <span className="text-xs text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <span className="text-sm font-medium text-primary">Explore Demo</span>
                        <Icon name="ArrowRight" size={16} color="var(--color-primary)" className="group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Don't See Your Fitness Business Type?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              We create custom solutions for every fitness business. From martial arts studios to rehabilitation centers, we've got you covered.
            </p>
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center space-x-2">
              <span>Request Custom Demo</span>
              <Icon name="ArrowRight" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoDiscoveryGrid;