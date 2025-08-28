import React from 'react';
import Icon from '../../../components/AppIcon';

const WhyChooseSection = () => {
  const differentiators = [
    {
      id: 1,
      icon: "Target",
      title: "Deep Industry Understanding",
      description: "We don't just build websites—we understand the fitness industry. From membership funnels to class scheduling, we know what drives results.",
      features: ["Fitness-specific features", "Industry best practices", "Conversion optimization", "Member journey mapping"],
      color: "primary"
    },
    {
      id: 2,
      icon: "BarChart3",
      title: "Proven Results",
      description: "Our fitness websites deliver measurable business growth. See real metrics from real clients who\'ve transformed their digital presence.",
      features: ["300% booking increases", "150% membership growth", "50% cost reduction", "24/7 automated systems"],
      color: "success"
    },
    {
      id: 3,
      icon: "Layers",
      title: "Comprehensive Solutions",
      description: "From design to deployment, marketing to maintenance—we provide everything your fitness business needs to succeed online.",
      features: ["Custom web design", "SEO optimization", "Social media integration", "Ongoing support"],
      color: "conversion"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Award" size={16} />
            <span>Why Choose DDK TECH</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Why Fitness Businesses Choose DDK TECH
          </h2>
          <p className="text-xl text-gray-600">
            We're not just another web design agency. We're fitness industry specialists who understand your unique challenges and opportunities.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {differentiators?.map((item, index) => (
            <div 
              key={item?.id}
              className="group relative bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-200"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${
                item?.color === 'primary' ? 'bg-primary/10 group-hover:bg-primary group-hover:text-white' :
                item?.color === 'success'? 'bg-success/10 group-hover:bg-success group-hover:text-white' : 'bg-conversion/10 group-hover:bg-conversion group-hover:text-white'
              }`}>
                <Icon 
                  name={item?.icon} 
                  size={28} 
                  color={`var(--color-${item?.color})`}
                  className="group-hover:text-white transition-colors duration-300"
                />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-900">
                  {item?.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item?.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {item?.features?.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        item?.color === 'primary' ? 'bg-primary/20' :
                        item?.color === 'success'? 'bg-success/20' : 'bg-conversion/20'
                      }`}>
                        <Icon 
                          name="Check" 
                          size={12} 
                          color={`var(--color-${item?.color})`}
                        />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                item?.color === 'primary' ? 'bg-gradient-to-br from-primary/5 to-transparent' :
                item?.color === 'success'? 'bg-gradient-to-br from-success/5 to-transparent' : 'bg-gradient-to-br from-conversion/5 to-transparent'
              }`}></div>

              {/* Number Badge */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-gray-100">
                <span className="text-sm font-bold text-gray-600">{index + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <div className="flex-1 text-left">
              <h3 className="text-xl font-bold mb-2">Ready to Transform Your Fitness Business?</h3>
              <p className="text-white/90">Join 50+ fitness businesses that trust DDK TECH for their digital success.</p>
            </div>
            <div className="flex-shrink-0">
              <button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2">
                <span>Get Started</span>
                <Icon name="ArrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;