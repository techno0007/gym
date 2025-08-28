import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { convertAndFormatToINRSymbol } from '../../../utils/currencyUtils';

const MembershipSection = () => {
  const [selectedTier, setSelectedTier] = useState('platinum');

  const membershipTiers = [
    {
      id: 'gold',
      name: 'Gold Elite',
      price: 2500,
      period: 'monthly',
      description: 'Premium access with exclusive amenities',
      features: [
        '24/7 Club Access',
        'Personal Training (4 sessions/month)',
        'Spa & Recovery Services',
        'Nutrition Consultation',
        'Guest Privileges (2/month)',
        'Premium Equipment Priority',
        'Concierge Services',
        'Member Events Access'
      ],
      popular: false,
      waitlist: false
    },
    {
      id: 'platinum',
      name: 'Platinum Reserve',
      price: 4200,
      period: 'monthly',
      description: 'Ultimate luxury fitness experience',
      features: [
        'All Gold Elite Benefits',
        'Private Training Suite Access',
        'Unlimited Personal Training',
        'Weekly Massage Therapy',
        'Custom Meal Planning',
        'Priority Booking Everything',
        'Exclusive Lounge Access',
        'Quarterly Health Assessment',
        'Unlimited Guest Privileges',
        'Valet Parking'
      ],
      popular: true,
      waitlist: true
    },
    {
      id: 'diamond',
      name: 'Diamond Legacy',
      price: 7500,
      period: 'monthly',
      description: 'By invitation only - The pinnacle of exclusivity',
      features: [
        'All Platinum Reserve Benefits',
        'Private Gym Suite (2hrs daily)',
        'Dedicated Personal Concierge',
        'In-Home Training Available',
        'Executive Health Program',
        'Exclusive Diamond Events',
        'Family Membership Included',
        'Global Partner Club Access',
        'Personal Chef Consultation',
        'Helicopter Pad Access'
      ],
      popular: false,
      waitlist: true
    }
  ];

  return (
    <section id="membership" className="py-24 bg-gradient-to-b from-gray-50 to-white">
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
            Exclusive
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> Memberships</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Limited to 150 members worldwide. Each tier offers unprecedented access to luxury fitness experiences designed for those who demand excellence.
          </p>
        </motion.div>

        {/* Membership Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {membershipTiers?.map((tier, index) => (
            <motion.div
              key={tier?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-white rounded-2xl shadow-elevation-lg border-2 transition-all duration-300 ${
                tier?.popular 
                  ? 'border-amber-500 scale-105' 
                  : selectedTier === tier?.id 
                    ? 'border-amber-500/50' 
                    : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {tier?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-amber-600 text-white px-6 py-2 rounded-full font-bold text-sm">
                    MOST POPULAR
                  </div>
                </div>
              )}
              
              {tier?.waitlist && (
                <div className="absolute -top-4 right-4">
                  <div className="bg-gray-800 text-white px-4 py-2 rounded-full font-bold text-xs">
                    WAITLIST
                  </div>
                </div>
              )}
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{tier?.name}</h3>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-amber-600">{convertAndFormatToINRSymbol(tier?.price)}</span>
                    <span className="text-gray-500 ml-2 text-lg">/{tier?.period}</span>
                  </div>
                  <p className="text-gray-600 text-lg">{tier?.description}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {tier?.features?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon name="CheckCircle" size={20} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={tier?.popular ? "default" : "outline"}
                  fullWidth
                  size="lg"
                  className={tier?.popular 
                    ? "bg-amber-600 hover:bg-amber-700 text-white" 
                    : "border-amber-500 text-amber-600 hover:bg-amber-50"
                  }
                  onClick={() => setSelectedTier(tier?.id)}
                >
                  {tier?.waitlist ? 'Join Waitlist' : 'Apply Now'}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Membership Application Process */}
        <motion.div 
          className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Membership Application Process
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our exclusive membership requires a careful selection process to ensure the perfect fit for our community.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Submit Application', desc: 'Complete our detailed membership inquiry form' },
              { step: '02', title: 'Private Interview', desc: 'One-on-one consultation with our membership director' },
              { step: '03', title: 'Facility Tour', desc: 'Exclusive tour of our world-class facilities' },
              { step: '04', title: 'Final Approval', desc: 'Review and approval by our membership committee' }
            ]?.map((step, index) => (
              <motion.div
                key={step?.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step?.step}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{step?.title}</h4>
                <p className="text-gray-600">{step?.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipSection;