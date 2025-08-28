import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      icon: "User",
      title: "One-on-One Training",
      description: "Personalized workout sessions tailored to your specific goals, fitness level, and preferences.",
      features: ["Custom workout plans", "Form correction", "Progress tracking", "Nutritional guidance"],
      price: "$80",
      duration: "per session",
      popular: true
    },
    {
      id: 2,
      icon: "Users",
      title: "Small Group Training",
      description: "Train with 2-4 people in a motivating group environment while receiving individual attention.",
      features: ["Group motivation", "Cost-effective", "Social accountability", "Varied workouts"],
      price: "$45",
      duration: "per person/session",
      popular: false
    },
    {
      id: 3,
      icon: "Apple",
      title: "Nutrition Coaching",
      description: "Comprehensive nutrition planning and coaching to complement your fitness journey.",
      features: ["Meal planning", "Macro tracking", "Supplement advice", "Lifestyle integration"],
      price: "$120",
      duration: "per month",
      popular: false
    },
    {
      id: 4,
      icon: "Monitor",
      title: "Virtual Training",
      description: "Online personal training sessions that bring professional guidance to your home.",
      features: ["Live video sessions", "Workout recordings", "Progress monitoring", "Flexible scheduling"],
      price: "$60",
      duration: "per session",
      popular: false
    }
  ];

  const specializations = [
    { icon: "Target", title: "Weight Loss", description: "Sustainable fat loss programs" },
    { icon: "Dumbbell", title: "Strength Building", description: "Muscle building and power development" },
    { icon: "Zap", title: "Athletic Performance", description: "Sport-specific training programs" },
    { icon: "Heart", title: "Functional Fitness", description: "Movement quality and daily life strength" },
    { icon: "Activity", title: "Injury Recovery", description: "Safe return to fitness protocols" },
    { icon: "Smile", title: "Senior Fitness", description: "Age-appropriate wellness programs" }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Sparkles" size={16} />
            <span>Professional Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Training Programs & Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose from a variety of training options designed to fit your lifestyle, budget, and fitness goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services?.map((service) => (
            <div key={service?.id} className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${service?.popular ? 'ring-2 ring-emerald-500' : ''}`}>
              {service?.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={service?.icon} size={32} color="#10b981" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service?.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service?.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {service?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={16} color="#10b981" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="text-center border-t border-slate-200 pt-6">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-slate-900">{service?.price}</span>
                  <span className="text-slate-600 text-sm ml-1">{service?.duration}</span>
                </div>
                <Button 
                  variant={service?.popular ? "default" : "outline"}
                  fullWidth
                  className={service?.popular ? "bg-emerald-500 hover:bg-emerald-600" : ""}
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Specializations */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Training Specializations</h3>
            <p className="text-lg text-slate-600">
              Expertise across multiple fitness disciplines to meet your unique needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specializations?.map((spec, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 rounded-xl hover:bg-slate-50 transition-colors duration-200">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={spec?.icon} size={24} color="#10b981" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">{spec?.title}</h4>
                  <p className="text-slate-600 text-sm">{spec?.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
              iconName="MessageCircle"
              iconPosition="left"
            >
              Discuss Your Goals
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;