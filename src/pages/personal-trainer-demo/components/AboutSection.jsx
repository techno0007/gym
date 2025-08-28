import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AboutSection = () => {
  const credentials = [
    { icon: "Award", title: "NASM-CPT", description: "Certified Personal Trainer" },
    { icon: "BookOpen", title: "Precision Nutrition", description: "Level 1 Certified" },
    { icon: "Heart", title: "CPR/AED", description: "First Aid Certified" },
    { icon: "GraduationCap", title: "Exercise Science", description: "Bachelor\'s Degree" }
  ];

  const philosophy = [
    {
      icon: "Target",
      title: "Goal-Oriented Approach",
      description: "Every workout is designed with your specific goals in mind, ensuring maximum efficiency and results."
    },
    {
      icon: "Users",
      title: "Holistic Wellness",
      description: "Fitness is more than exercise - it's about creating sustainable lifestyle changes that last."
    },
    {
      icon: "Zap",
      title: "Progressive Training",
      description: "Gradual, systematic progression that challenges you while respecting your body's limits."
    },
    {
      icon: "Heart",
      title: "Supportive Partnership",
      description: "I'm not just your trainer - I'm your partner, cheerleader, and accountability coach."
    }
  ];

  const timeline = [
    {
      year: "2016",
      title: "Fitness Journey Begins",
      description: "Started my own transformation, losing 40 pounds and discovering my passion for fitness."
    },
    {
      year: "2018",
      title: "Professional Certification",
      description: "Earned NASM-CPT certification and began training clients part-time."
    },
    {
      year: "2020",
      title: "Full-Time Trainer",
      description: "Transitioned to full-time personal training, helping 100+ clients achieve their goals."
    },
    {
      year: "2022",
      title: "Nutrition Specialist",
      description: "Added Precision Nutrition certification to provide comprehensive wellness coaching."
    },
    {
      year: "2024",
      title: "Elite Trainer Status",
      description: "Recognized as top trainer with 500+ successful client transformations."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="User" size={16} />
            <span>About Your Trainer</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Meet Alex Rodriguez
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Your dedicated partner in achieving lasting fitness transformation and optimal health.
          </p>
        </div>

        {/* Main About Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900">
                From Personal Struggle to Professional Success
              </h3>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  My fitness journey began not as a trainer, but as someone struggling with weight, low energy, and poor self-confidence. Eight years ago, I weighed 40 pounds more and felt trapped in an unhealthy lifestyle.
                </p>
                <p>
                  That personal transformation ignited a passion for helping others achieve what I once thought was impossible. I realized that fitness isn't just about looking good - it's about feeling confident, energetic, and capable in every aspect of life.
                </p>
                <p>
                  Today, with over 500 successful client transformations, I bring both professional expertise and personal understanding to every training session. I know what it feels like to struggle, and I know what it takes to succeed.
                </p>
              </div>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4">
              {credentials?.map((credential, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Icon name={credential?.icon} size={20} color="#10b981" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{credential?.title}</div>
                    <div className="text-slate-600 text-sm">{credential?.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Alex Rodriguez - Personal Trainer"
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Stats Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-emerald-600">8+</div>
                  <div className="text-slate-600 text-sm">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-600">500+</div>
                  <div className="text-slate-600 text-sm">Clients Trained</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-600">95%</div>
                  <div className="text-slate-600 text-sm">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Training Philosophy */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Training Philosophy</h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              My approach to fitness is built on four core principles that ensure sustainable, long-term success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {philosophy?.map((principle, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <Icon name={principle?.icon} size={32} color="#10b981" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">{principle?.title}</h4>
                <p className="text-slate-600 leading-relaxed">{principle?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Timeline */}
        <div className="bg-gradient-to-br from-slate-900 to-emerald-900 rounded-3xl p-8 lg:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Professional Journey</h3>
            <p className="text-slate-300 max-w-2xl mx-auto">
              From personal transformation to helping hundreds achieve their fitness goals.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-emerald-500/30 hidden lg:block"></div>

            <div className="space-y-12">
              {timeline?.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:space-x-12`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center lg:text-left mb-6 lg:mb-0`}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                      <div className="text-emerald-400 font-bold text-lg mb-2">{item?.year}</div>
                      <h4 className="text-xl font-bold mb-3">{item?.title}</h4>
                      <p className="text-slate-300 leading-relaxed">{item?.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900 z-10 hidden lg:block"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;