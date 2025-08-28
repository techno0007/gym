import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { convertAndFormatToINRSymbol } from '../../../utils/currencyUtils';

const MembershipSection = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const membershipPlans = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Perfect for getting started',
      monthlyPrice: 29,
      yearlyPrice: 290,
      color: 'blue',
      popular: false,
      features: [
        'Access to gym floor',
        'Basic equipment usage',
        'Locker room access',
        'Mobile app access',
        'Guest pass (2/month)'
      ],
      limitations: [
        'No group classes',
        'No personal training',
        'Peak hours only'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Most popular choice',
      monthlyPrice: 59,
      yearlyPrice: 590,
      color: 'orange',
      popular: true,
      features: [
        'All Basic features',
        'Unlimited group classes',
        'Nutrition consultation',
        'Towel service',
        'Guest pass (5/month)',
        'Priority booking',
        'Sauna & steam room'
      ],
      limitations: [
        'Limited personal training sessions'
      ]
    },
    {
      id: 'elite',
      name: 'Elite',
      description: 'Complete fitness experience',
      monthlyPrice: 99,
      yearlyPrice: 990,
      color: 'purple',
      popular: false,
      features: [
        'All Premium features',
        'Unlimited personal training',
        'Massage therapy (2/month)',
        'VIP locker room',
        'Unlimited guest passes',
        'Meal planning service',
        'Recovery suite access',
        'Priority support'
      ],
      limitations: []
    }
  ];

  const getPrice = (plan) => {
    return billingCycle === 'monthly' ? plan?.monthlyPrice : plan?.yearlyPrice;
  };

  const getSavings = (plan) => {
    const monthlyCost = plan?.monthlyPrice * 12;
    const yearlyCost = plan?.yearlyPrice;
    return monthlyCost - yearlyCost;
  };

  return (
    <section id="memberships" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your
            <span className="text-orange-600"> Membership</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Flexible plans designed to fit your lifestyle and fitness goals. All memberships include our satisfaction guarantee.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-lg">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'yearly'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Save up to ₹{getSavings(membershipPlans[1])}
              </span>
            </button>
          </div>
        </div>

        {/* Membership Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {membershipPlans?.map((plan) => (
            <div
              key={plan?.id}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                plan?.popular
                  ? 'border-orange-500 scale-105'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-600 text-white px-6 py-2 rounded-full font-bold text-sm">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan?.name}</h3>
                  <p className="text-gray-600 mb-6">{plan?.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">
                      {convertAndFormatToINRSymbol(getPrice(plan))}
                    </span>
                    <span className="text-gray-500 ml-2">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>

                  {billingCycle === 'yearly' && (
                    <div className="text-sm text-green-600 font-medium mb-4">
                      Save ₹{getSavings(plan)} per year
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                  {plan?.features?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon name="CheckCircle" size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan?.limitations?.length > 0 && (
                    <>
                      <h4 className="font-semibold text-gray-900 mt-6 mb-3">Limitations:</h4>
                      {plan?.limitations?.map((limitation, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <Icon name="XCircle" size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>

                <Button
                  variant={plan?.popular ? "default" : "outline"}
                  fullWidth
                  className={plan?.popular
                    ? "bg-orange-600 hover:bg-orange-700 text-white"
                    : "border-orange-500 text-orange-600 hover:bg-orange-50"
                  }
                >
                  {plan?.popular ? 'Get Started' : 'Choose Plan'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            All Memberships Include
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {[
              { icon: 'Shield', title: 'Satisfaction Guarantee', desc: '30-day money-back guarantee' },
              { icon: 'Users', title: 'Community Access', desc: 'Join our fitness community' },
              { icon: 'Smartphone', title: 'Mobile App', desc: 'Track progress and book classes' }
            ]?.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name={item?.icon} size={24} className="text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item?.title}</h4>
                <p className="text-gray-600 text-sm">{item?.desc}</p>
              </div>
            ))}
          </div>
          
          <p className="text-gray-600">
            All memberships include a 7-day free trial and no setup fees
          </p>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;