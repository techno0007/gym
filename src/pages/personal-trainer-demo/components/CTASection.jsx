import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const guarantees = [
    {
      icon: "Shield",
      title: "100% Satisfaction Guarantee",
      description: "If you're not completely satisfied with your first session, it's on me."
    },
    {
      icon: "Clock", 
      title: "Flexible Scheduling",
      description: "Sessions available 6 AM - 8 PM, 7 days a week to fit your busy lifestyle."
    },
    {
      icon: "Users",
      title: "Ongoing Support", 
      description: "24/7 text support for questions, motivation, and accountability."
    }
  ];

  const stats = [
    { number: "500+", label: "Clients Transformed" },
    { number: "95%", label: "Success Rate" },
    { number: "8+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Zap" size={16} />
            <span>Ready to Transform?</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Your Transformation
            <span className="block text-emerald-400">Starts Today</span>
          </h2>
          
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Stop waiting for the "perfect time" to start. Every day you delay is another day away from the stronger, healthier, more confident version of yourself.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="xl"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 text-lg font-semibold"
              iconName="Calendar"
              iconPosition="left"
              iconSize={24}
            >
              Book Free Consultation
            </Button>
            <Button 
              variant="outline"
              size="xl"
              className="border-slate-600 text-white hover:bg-slate-800 px-10 py-4 text-lg font-semibold"
              iconName="MessageCircle"
              iconPosition="left"
              iconSize={24}
            >
              Ask Questions
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-slate-400 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} color="#10b981" />
              <span>Certified Professional</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={16} color="#10b981" />
              <span>8+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} color="#10b981" />
              <span>500+ Success Stories</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} color="#10b981" />
              <span>5-Star Rated</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-emerald-400 mb-2">
                {stat.number}
              </div>
              <div className="text-slate-300 text-sm lg:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {guarantees.map((guarantee, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={guarantee.icon} size={32} color="#10b981" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{guarantee.title}</h3>
              <p className="text-slate-300 leading-relaxed">{guarantee.description}</p>
            </div>
          ))}
        </div>

        {/* Urgency Section */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Icon name="Clock" size={24} color="#10b981" />
              <span className="text-emerald-400 font-semibold text-lg">Limited Availability</span>
            </div>
            
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Only 3 New Client Spots Available This Month
            </h3>
            
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              I limit my client roster to ensure every person gets the attention and results they deserve. Don't wait - secure your spot today.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-emerald-400 mb-1">Free</div>
                  <div className="text-slate-300 text-sm">Initial Consultation</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400 mb-1">Custom</div>
                  <div className="text-slate-300 text-sm">Training Plan</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400 mb-1">24/7</div>
                  <div className="text-slate-300 text-sm">Support Access</div>
                </div>
              </div>
            </div>

            <Button 
              size="xl"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 py-4 text-xl font-bold shadow-2xl"
              iconName="ArrowRight"
              iconPosition="right"
              iconSize={24}
            >
              Claim Your Spot Now
            </Button>

            <p className="text-slate-400 text-sm mt-4">
              No commitment required • Free consultation • Results guaranteed
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center mt-16 pt-16 border-t border-slate-700">
          <h4 className="text-2xl font-bold text-white mb-6">Ready to Get Started?</h4>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-slate-300">
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={20} color="#10b981" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Mail" size={20} color="#10b981" />
              <span>alex@personaltrainer.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="MessageCircle" size={20} color="#10b981" />
              <span>Text for instant response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;