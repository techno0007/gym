import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-emerald-400 font-semibold text-lg">Elite Personal Training</h3>
                  <p className="text-slate-300 text-sm">NASM-CPT • Precision Nutrition Certified</p>
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Transform Your
                <span className="block text-emerald-400">Body & Life</span>
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                Achieve your fitness goals with personalized training programs designed specifically for your body, lifestyle, and aspirations.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8 border-y border-slate-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">500+</div>
                <div className="text-slate-400 text-sm">Clients Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">8+</div>
                <div className="text-slate-400 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">95%</div>
                <div className="text-slate-400 text-sm">Success Rate</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
              >
                Book Free Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-slate-600 text-white hover:bg-slate-800 px-8 py-4"
                iconName="Play"
                iconPosition="left"
                iconSize={20}
              >
                Watch Success Stories
              </Button>
            </div>

            {/* Certifications */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={20} color="#10b981" />
                <span className="text-slate-300 text-sm">NASM-CPT Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={20} color="#10b981" />
                <span className="text-slate-300 text-sm">Precision Nutrition</span>
              </div>
            </div>
          </div>

          {/* Trainer Image */}
          <div className="relative">
            <div className="relative z-10">
              <div className="w-full max-w-md mx-auto">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Professional Personal Trainer"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-slate-700/30 rounded-full blur-xl"></div>
            
            {/* Achievement Badge */}
            <div className="absolute top-8 -left-4 bg-white rounded-lg p-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Icon name="Trophy" size={20} color="#10b981" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Top Trainer</div>
                  <div className="text-slate-600 text-sm">2024 Award</div>
                </div>
              </div>
            </div>

            {/* Client Success Badge */}
            <div className="absolute bottom-8 -right-4 bg-white rounded-lg p-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Icon name="Users" size={20} color="#10b981" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">500+ Clients</div>
                  <div className="text-slate-600 text-sm">Transformed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 text-white/60">
          <span className="text-sm">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;