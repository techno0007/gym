import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { convertAndFormatToINRSymbol, getRandomIndianName } from '../../../utils/currencyUtils';

const MembershipSection = () => {
  const [selectedPlan, setSelectedPlan] = useState('unlimited');

  const membershipPlans = [
    {
      id: 'drop-in',
      name: 'Drop-In',
      price: 25,
      period: 'per class',
      description: 'Perfect for trying us out or occasional visits',
      features: [
        'Single class access',
        'All equipment included',
        'Beginner-friendly coaching',
        'No commitment required'
      ],
      limitations: [
        'No member perks',
        'Limited class availability'
      ],
      popular: false,
      cta: 'Book Drop-In'
    },
    {
      id: 'unlimited',
      name: 'Unlimited',
      price: 179,
      period: 'per month',
      description: 'Full access to transform your fitness journey',
      features: [
        'Unlimited classes',
        'All WOD sessions',
        'Open gym access (6am-10pm)',
        'Nutrition coaching consultation',
        'Member challenges & competitions',
        'Community events access',
        'Progress tracking app',
        'Guest pass (2 per month)'
      ],
      limitations: [],
      popular: true,
      cta: 'Start Unlimited'
    },
    {
      id: '8-classes',
      name: '8 Classes',
      price: 129,
      period: 'per month',
      description: 'Consistent training with flexibility',
      features: [
        '8 classes per month',
        'Rollover unused classes (max 4)',
        'Open gym access (limited)',
        'Member community access',
        'Progress tracking'
      ],
      limitations: [
        'Limited open gym hours',
        'No guest passes'
      ],
      popular: false,
      cta: 'Choose 8 Classes'
    },
    {
      id: '4-classes',
      name: '4 Classes',
      price: 79,
      period: 'per month',
      description: 'Great for getting started or supplementing training',
      features: [
        '4 classes per month',
        'Beginner-focused coaching',
        'Basic progress tracking',
        'Community access'
      ],
      limitations: [
        'No open gym access',
        'No rollover classes',
        'No guest passes'
      ],
      popular: false,
      cta: 'Start with 4'
    }
  ];

  const specialOffers = [
    {
      id: 1,
      title: 'Military & First Responders',
      discount: '15% OFF',
      description: 'Thank you for your service. Valid ID required.',
      icon: 'Shield',
      color: 'blue'
    },
    {
      id: 2,
      title: 'Student Discount',
      discount: '20% OFF',
      description: 'Full-time students with valid student ID.',
      icon: 'GraduationCap',
      color: 'green'
    },
    {
      id: 3,
      title: 'Corporate Memberships',
      discount: '25% OFF',
      description: 'Groups of 5+ employees from the same company.',
      icon: 'Building',
      color: 'purple'
    },
    {
      id: 4,
      title: 'Family Plan',
      discount: '30% OFF',
      description: 'Second family member gets 30% off their membership.',
      icon: 'Users',
      color: 'orange'
    }
  ];

  const additionalServices = [
    {
      name: 'Personal Training',
      price: 85,
      period: 'per session',
      description: '1-on-1 coaching for accelerated results'
    },
    {
      name: 'Nutrition Coaching',
      price: 150,
      period: 'per month',
      description: 'Personalized meal plans and ongoing support'
    },
    {
      name: 'Competition Prep',
      price: 200,
      period: 'per month',
      description: 'Specialized training for CrossFit competitions'
    }
  ];

  const faqs = [
    {
      question: 'Can I freeze my membership?',
      answer: `Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel. A ₹${convertAndFormatToINRSymbol(25)} processing fee applies.`
    },
    {
      question: 'What if I want to cancel?',
      answer: 'No long-term contracts! You can cancel anytime with 30 days written notice. We believe in earning your membership every month.'
    },
    {
      question: 'Do you offer trial periods?',
      answer: `Absolutely! We offer a 7-day trial for ₹${convertAndFormatToINRSymbol(39)} that includes unlimited classes and full gym access. If you join within the trial period, we'll credit the ₹${convertAndFormatToINRSymbol(39)} toward your first month.`
    },
    {
      question: 'What\'s included in open gym access?',
      answer: 'Open gym includes access to all equipment, barbells, plates, rigs, and cardio equipment. Perfect for skill work, makeup WODs, or additional training.'
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            JOIN THE BOX
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the membership that fits your goals. No long-term contracts, just results-driven training and an incredible community.
          </p>
        </motion.div>

        {/* Membership Plans */}
        <motion.div 
          className="grid lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {membershipPlans?.map((plan) => (
            <div 
              key={plan?.id}
              className={`relative bg-gray-900 rounded-2xl border-2 transition-all duration-300 ${
                plan?.popular 
                  ? 'border-red-500 scale-105' 
                  : selectedPlan === plan?.id 
                    ? 'border-red-500/50' :'border-gray-800 hover:border-gray-700'
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-sm">
                    MOST POPULAR
                  </div>
                </div>
              )}
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-black text-white mb-2">{plan?.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-black text-red-500">{convertAndFormatToINRSymbol(plan?.price)}</span>
                    <span className="text-gray-400 ml-2">{plan?.period}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{plan?.description}</p>
                </div>

                <div className="space-y-3 mb-8">
                  {plan?.features?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon name="CheckCircle" size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan?.limitations?.map((limitation, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon name="XCircle" size={16} className="text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500 text-sm">{limitation}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={plan?.popular ? "default" : "outline"}
                  fullWidth
                  className={plan?.popular ? "bg-red-600 hover:bg-red-700" : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"}
                  onClick={() => setSelectedPlan(plan?.id)}
                >
                  {plan?.cta}
                </Button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Special Offers */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-white text-center mb-8">Special Discounts</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialOffers?.map((offer) => (
              <div key={offer?.id} className="bg-gray-900 rounded-xl p-6 border border-gray-800 text-center">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${
                  offer?.color === 'blue' ? 'bg-blue-600/20' :
                  offer?.color === 'green' ? 'bg-green-600/20' :
                  offer?.color === 'purple'? 'bg-purple-600/20' : 'bg-orange-600/20'
                }`}>
                  <Icon 
                    name={offer?.icon} 
                    size={24} 
                    className={
                      offer?.color === 'blue' ? 'text-blue-500' :
                      offer?.color === 'green' ? 'text-green-500' :
                      offer?.color === 'purple'? 'text-purple-500' : 'text-orange-500'
                    }
                  />
                </div>
                <h4 className="text-white font-bold mb-2">{offer?.title}</h4>
                <div className={`text-2xl font-black mb-2 ${
                  offer?.color === 'blue' ? 'text-blue-500' :
                  offer?.color === 'green' ? 'text-green-500' :
                  offer?.color === 'purple'? 'text-purple-500' : 'text-orange-500'
                }`}>
                  {offer?.discount}
                </div>
                <p className="text-gray-400 text-sm">{offer?.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Additional Services */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-white text-center mb-8">Additional Services</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {additionalServices?.map((service, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h4 className="text-white font-bold text-lg mb-2">{service?.name}</h4>
                <div className="mb-4">
                  <span className="text-2xl font-black text-red-500">{convertAndFormatToINRSymbol(service?.price)}</span>
                  <span className="text-gray-400 ml-2">{service?.period}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{service?.description}</p>
                <Button 
                  variant="outline" 
                  fullWidth
                  className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                >
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-white text-center mb-8">Frequently Asked Questions</h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs?.map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-xl border border-gray-800">
                <div className="p-6">
                  <h4 className="text-white font-bold mb-3 flex items-center">
                    <Icon name="HelpCircle" size={20} className="mr-3 text-red-500" />
                    {faq?.question}
                  </h4>
                  <p className="text-gray-400 leading-relaxed pl-8">{faq?.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-red-600/10 border border-red-500/30 rounded-2xl p-8">
            <h3 className="text-3xl font-black text-white mb-4">
              READY TO START YOUR TRANSFORMATION?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join hundreds of athletes who have transformed their lives at Forge CrossFit. Your strongest self is waiting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="default" 
                size="lg"
                className="bg-red-600 hover:bg-red-700"
                iconName="Zap"
                iconPosition="left"
              >
                Start 7-Day Trial ({convertAndFormatToINRSymbol(39)})
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black"
                iconName="Calendar"
                iconPosition="left"
              >
                Schedule Tour
              </Button>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              No long-term contracts • Cancel anytime • 30-day notice
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipSection;