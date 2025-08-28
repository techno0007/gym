import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExpertiseSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const expertiseAreas = [
    {
      id: 1,
      title: "Fitness Industry Trends",
      icon: "TrendingUp",
      description: "Stay ahead with insights into the latest fitness industry developments and digital transformation strategies.",
      content: {
        trends: [
          "Virtual and hybrid fitness experiences gaining 400% growth",
          "AI-powered personalization increasing member retention by 35%",
          "Mobile-first booking systems driving 250% more conversions",
          "Community-building features boosting engagement by 180%"
        ],
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
      }
    },
    {
      id: 2,
      title: "Conversion Optimization",
      icon: "Target",
      description: "Proven strategies that turn website visitors into paying members through data-driven design decisions.",
      content: {
        strategies: [
          "Strategic CTA placement increasing sign-ups by 300%",
          "Social proof integration boosting trust and conversions",
          "Streamlined membership funnels reducing drop-off by 60%",
          "Mobile optimization capturing 70% more mobile leads"
        ],
        image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=600&h=400&fit=crop"
      }
    },
    {
      id: 3,
      title: "Technical Excellence",
      icon: "Code",
      description: "Cutting-edge web technologies and performance optimization that keeps your site fast and reliable.",
      content: {
        technologies: [
          "Sub-3-second load times improving SEO rankings by 40%",
          "Progressive Web App features for offline accessibility",
          "Advanced security measures protecting member data",
          "Scalable architecture supporting business growth"
        ],
        image: "https://images.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg?w=600&h=400&fit=crop"
      }
    }
  ];

  const caseStudies = [
    {
      id: 1,
      title: "FitLife Gym Transformation",
      businessType: "Modern Gym",
      challenge: "Outdated website with poor mobile experience and low conversion rates",
      solution: "Complete redesign with mobile-first approach and conversion optimization",
      results: [
        { metric: "Online Bookings", improvement: "+300%" },
        { metric: "Mobile Traffic", improvement: "+250%" },
        { metric: "Member Retention", improvement: "+45%" }
      ],
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      timeline: "3 months"
    },
    {
      id: 2,
      title: "Zen Yoga Studio Success",
      businessType: "Yoga Studio",
      challenge: "Difficulty showcasing serene brand identity and managing class bookings",
      solution: "Mindful design approach with integrated booking and community features",
      results: [
        { metric: "Class Bookings", improvement: "+200%" },
        { metric: "Retreat Sales", improvement: "+180%" },
        { metric: "Community Engagement", improvement: "+150%" }
      ],
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?w=400&h=300&fit=crop",
      timeline: "2 months"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Brain" size={16} />
            <span>Our Expertise</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Fitness Industry Expertise That Drives Results
          </h2>
          <p className="text-xl text-gray-600">
            We don't just build websites—we understand the fitness industry inside and out. Our expertise spans trends, technology, and proven conversion strategies.
          </p>
        </div>

        {/* Expertise Tabs */}
        <div className="mb-16">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {expertiseAreas?.map((area, index) => (
              <button
                key={area?.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === index
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon name={area?.icon} size={20} />
                <span>{area?.title}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {expertiseAreas?.[activeTab]?.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {expertiseAreas?.[activeTab]?.description}
                  </p>
                </div>

                {/* Dynamic Content */}
                <div className="space-y-4">
                  {Object.values(expertiseAreas?.[activeTab]?.content)?.[0]?.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Icon name="Check" size={14} color="var(--color-primary)" />
                      </div>
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button className="inline-flex items-center space-x-2 text-primary font-semibold hover:text-primary/80 transition-colors duration-200">
                    <span>Learn More About Our Approach</span>
                    <Icon name="ArrowRight" size={16} />
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={expertiseAreas?.[activeTab]?.content?.image}
                    alt={expertiseAreas?.[activeTab]?.title}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">98%</div>
                      <div className="text-xs text-gray-600">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Previews */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Case Study Previews
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how our expertise translates into real-world success stories for fitness businesses like yours.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {caseStudies?.map((study) => (
              <div key={study?.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
                <div className="relative h-48">
                  <Image
                    src={study?.image}
                    alt={study?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {study?.businessType}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                      {study?.timeline}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{study?.title}</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Challenge:</h5>
                      <p className="text-gray-600 text-sm">{study?.challenge}</p>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Solution:</h5>
                      <p className="text-gray-600 text-sm">{study?.solution}</p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Results:</h5>
                      <div className="grid grid-cols-3 gap-4">
                        {study?.results?.map((result, index) => (
                          <div key={index} className="text-center">
                            <div className="text-lg font-bold text-success">{result?.improvement}</div>
                            <div className="text-xs text-gray-600">{result?.metric}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <button className="inline-flex items-center space-x-2 text-primary font-semibold hover:text-primary/80 transition-colors duration-200">
                      <span>Read Full Case Study</span>
                      <Icon name="ExternalLink" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Leverage Our Expertise?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Let's discuss how our fitness industry expertise can transform your digital presence and drive real business results.
            </p>
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center space-x-2">
              <span>Schedule Strategy Call</span>
              <Icon name="Calendar" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;