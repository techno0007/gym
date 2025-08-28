import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Owner, FitLife Gym",
      location: "Austin, Texas",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `DDK TECH completely transformed our online presence. Within 3 months of launching our new website, we saw a 300% increase in online bookings and our membership grew by 150%. The design perfectly captures our brand energy.`,
      metrics: {
        bookingIncrease: "300%",
        membershipGrowth: "150%",
        timeframe: "3 months"
      },
      businessType: "Modern Gym"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Head Trainer, Elite CrossFit",
      location: "Denver, Colorado",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `The team at DDK TECH understood our CrossFit community perfectly. Our new website showcases our competitive spirit and has helped us build a stronger online community. Class registrations are up 250% and we've reduced administrative work by 50%.`,
      metrics: {
        registrationIncrease: "250%",
        adminReduction: "50%",
        timeframe: "4 months"
      },
      businessType: "CrossFit Club"
    },
    {
      id: 3,
      name: "Emma Thompson",
      role: "Founder, Zen Yoga Studio",
      location: "Portland, Oregon",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `DDK TECH created a website that truly reflects our peaceful, mindful approach to wellness. The serene design and smooth booking system have attracted exactly the right students. Our retreat bookings increased by 200% in just 2 months.`,
      metrics: {
        retreatBookings: "200%",
        studentRetention: "85%",
        timeframe: "2 months"
      },
      businessType: "Yoga Studio"
    },
    {
      id: 4,
      name: "David Chen",
      role: "Personal Trainer & Nutritionist",
      location: "San Francisco, California",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `As a solo trainer, I needed a website that would establish credibility and streamline my client management. DDK TECH delivered beyond expectations. My client base doubled, and the automated scheduling system saves me 10 hours per week.`,
      metrics: {
        clientIncrease: "100%",
        timeSaved: "10 hrs/week",
        timeframe: "6 months"
      },
      businessType: "Personal Trainer"
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="MessageSquare" size={16} />
            <span>Client Success Stories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Real Results from Real Fitness Businesses
          </h2>
          <p className="text-xl text-gray-600">
            Don't just take our word for it. See how DDK TECH has helped fitness businesses across the country achieve remarkable growth.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left Side - Testimonial Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonials?.[activeTestimonial]?.rating)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={20} color="var(--color-warning)" className="fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg lg:text-xl text-gray-700 leading-relaxed">
                    "{testimonials?.[activeTestimonial]?.quote}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Image
                        src={testimonials?.[activeTestimonial]?.avatar}
                        alt={testimonials?.[activeTestimonial]?.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-white flex items-center justify-center">
                        <Icon name="Check" size={12} color="white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonials?.[activeTestimonial]?.name}</h4>
                      <p className="text-gray-600">{testimonials?.[activeTestimonial]?.role}</p>
                      <p className="text-sm text-gray-500">{testimonials?.[activeTestimonial]?.location}</p>
                    </div>
                  </div>

                  {/* Business Type Badge */}
                  <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    <Icon name="Building" size={14} />
                    <span>{testimonials?.[activeTestimonial]?.businessType}</span>
                  </div>
                </div>
              </div>

              {/* Right Side - Metrics */}
              <div className="bg-gradient-to-br from-primary to-secondary p-8 lg:p-12 text-white flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-8">Results Achieved</h3>
                <div className="space-y-6">
                  {Object.entries(testimonials?.[activeTestimonial]?.metrics)?.map(([key, value], index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <Icon 
                            name={
                              key?.includes('Increase') || key?.includes('Growth') ? 'TrendingUp' :
                              key?.includes('Reduction') || key?.includes('Saved') ? 'Clock' :
                              'Calendar'
                            } 
                            size={20} 
                          />
                        </div>
                        <span className="text-white/90 capitalize">
                          {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                        </span>
                      </div>
                      <span className="text-2xl font-bold">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Quote Icon */}
                <div className="absolute top-8 right-8 opacity-20">
                  <Icon name="Quote" size={48} />
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
            >
              <Icon name="ChevronLeft" size={20} color="var(--color-primary)" />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial 
                      ? 'bg-primary scale-125' :'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
            >
              <Icon name="ChevronRight" size={20} color="var(--color-primary)" />
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {[
            { label: "Fitness Websites Built", value: "50+", icon: "Globe" },
            { label: "Average Growth Rate", value: "200%", icon: "TrendingUp" },
            { label: "Client Satisfaction", value: "98%", icon: "Heart" },
            { label: "Years of Experience", value: "5+", icon: "Award" }
          ]?.map((stat, index) => (
            <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat?.value}</div>
              <div className="text-sm text-gray-600">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;