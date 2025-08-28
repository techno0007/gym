import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourcesSection = () => {
  const [activeTab, setActiveTab] = useState('workouts');

  const workoutVideos = [
    {
      id: 1,
      title: "Full Body HIIT Workout",
      duration: "25 min",
      level: "Intermediate",
      equipment: "Bodyweight",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "High-intensity interval training to burn calories and build strength"
    },
    {
      id: 2,
      title: "Upper Body Strength",
      duration: "30 min",
      level: "Beginner",
      equipment: "Dumbbells",
      thumbnail: "https://images.unsplash.com/photo-1583341612074-ccea5cd64f6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Build upper body strength with progressive dumbbell exercises"
    },
    {
      id: 3,
      title: "Core & Stability",
      duration: "20 min",
      level: "All Levels",
      equipment: "Mat",
      thumbnail: "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Strengthen your core and improve balance and stability"
    },
    {
      id: 4,
      title: "Lower Body Power",
      duration: "35 min",
      level: "Advanced",
      equipment: "Barbell",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Advanced lower body workout for strength and power development"
    }
  ];

  const nutritionTips = [
    {
      id: 1,
      category: "Meal Prep",
      title: "5 Easy Meal Prep Ideas for Busy Professionals",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      excerpt: "Simple, nutritious meal prep strategies that save time and support your fitness goals."
    },
    {
      id: 2,
      category: "Hydration",
      title: "The Ultimate Guide to Proper Hydration",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      excerpt: "Learn how much water you really need and when to drink it for optimal performance."
    },
    {
      id: 3,
      category: "Supplements",
      title: "Essential Supplements for Fitness Goals",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      excerpt: "Evidence-based guide to supplements that actually make a difference."
    }
  ];

  const progressTools = [
    {
      id: 1,
      title: "Body Measurement Tracker",
      description: "Track your measurements and see visual progress over time",
      icon: "Ruler",
      features: ["Multiple measurement points", "Progress photos", "Trend analysis", "Goal setting"]
    },
    {
      id: 2,
      title: "Workout Log",
      description: "Record your workouts and track strength improvements",
      icon: "BarChart3",
      features: ["Exercise database", "Weight progression", "Volume tracking", "Personal records"]
    },
    {
      id: 3,
      title: "Nutrition Diary",
      description: "Monitor your daily nutrition and eating habits",
      icon: "Apple",
      features: ["Calorie tracking", "Macro breakdown", "Meal timing", "Hydration log"]
    },
    {
      id: 4,
      title: "Goal Setting Planner",
      description: "Set SMART goals and track your achievement progress",
      icon: "Target",
      features: ["SMART goal framework", "Milestone tracking", "Progress visualization", "Achievement badges"]
    }
  ];

  const tabs = [
    { id: 'workouts', label: 'Workout Videos', icon: 'Play' },
    { id: 'nutrition', label: 'Nutrition Tips', icon: 'Apple' },
    { id: 'tracking', label: 'Progress Tools', icon: 'BarChart3' }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="BookOpen" size={16} />
            <span>Free Resources</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Your Fitness Resource Library
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Access free workout videos, nutrition guides, and progress tracking tools to support your fitness journey.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            <div className="flex space-x-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    activeTab === tab?.id
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon name={tab?.icon} size={20} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {/* Workout Videos Tab */}
          {activeTab === 'workouts' && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Free Workout Videos</h3>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Follow along with these professionally designed workouts you can do anywhere, anytime.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {workoutVideos?.map((video) => (
                  <div key={video?.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="relative">
                      <Image
                        src={video?.thumbnail}
                        alt={video?.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                          <Icon name="Play" size={24} color="white" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {video?.duration}
                      </div>
                      <div className="absolute top-4 right-4 bg-emerald-500 text-white px-2 py-1 rounded text-sm">
                        {video?.level}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h4 className="font-bold text-slate-900 mb-2">{video?.title}</h4>
                      <p className="text-slate-600 text-sm mb-4">{video?.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon name="Dumbbell" size={16} color="#6b7280" />
                          <span className="text-slate-500 text-sm">{video?.equipment}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          Watch Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white"
                  iconName="Youtube"
                  iconPosition="left"
                >
                  View All Videos
                </Button>
              </div>
            </div>
          )}

          {/* Nutrition Tips Tab */}
          {activeTab === 'nutrition' && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Nutrition Guides & Tips</h3>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Evidence-based nutrition advice to fuel your workouts and support your goals.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {nutritionTips?.map((tip) => (
                  <article key={tip?.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="relative">
                      <Image
                        src={tip?.image}
                        alt={tip?.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {tip?.category}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h4 className="font-bold text-slate-900 mb-3 leading-tight">{tip?.title}</h4>
                      <p className="text-slate-600 text-sm mb-4 leading-relaxed">{tip?.excerpt}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon name="Clock" size={16} color="#6b7280" />
                          <span className="text-slate-500 text-sm">{tip?.readTime}</span>
                        </div>
                        <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                          Read More
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-8 text-white text-center">
                <h4 className="text-2xl font-bold mb-4">Want Personalized Nutrition Coaching?</h4>
                <p className="mb-6 max-w-2xl mx-auto">
                  Get a custom meal plan and ongoing nutrition support tailored to your specific goals and lifestyle.
                </p>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-emerald-600"
                >
                  Learn About Nutrition Coaching
                </Button>
              </div>
            </div>
          )}

          {/* Progress Tools Tab */}
          {activeTab === 'tracking' && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Progress Tracking Tools</h3>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Use these tools to monitor your progress and stay motivated on your fitness journey.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {progressTools?.map((tool) => (
                  <div key={tool?.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon name={tool?.icon} size={32} color="#10b981" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{tool?.title}</h4>
                        <p className="text-slate-600">{tool?.description}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {tool?.features?.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Icon name="Check" size={16} color="#10b981" />
                          <span className="text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button 
                      fullWidth
                      variant="outline"
                      iconName="Download"
                      iconPosition="left"
                    >
                      Download Tool
                    </Button>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 text-white">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-3xl font-bold mb-4">Premium Progress Tracking</h4>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      Get access to advanced analytics, personalized insights, and direct feedback on your progress with my premium tracking service.
                    </p>
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3">
                        <Icon name="Check" size={16} color="#10b981" />
                        <span>Weekly progress analysis</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Check" size={16} color="#10b981" />
                        <span>Personalized recommendations</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Check" size={16} color="#10b981" />
                        <span>Direct trainer feedback</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Check" size={16} color="#10b981" />
                        <span>Goal adjustment support</span>
                      </div>
                    </div>
                    <Button 
                      size="lg"
                      className="bg-emerald-500 hover:bg-emerald-600"
                      iconName="ArrowRight"
                      iconPosition="right"
                    >
                      Learn More
                    </Button>
                  </div>
                  
                  <div className="relative">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">This Week's Progress</span>
                          <span className="text-emerald-400 font-semibold">+2.3%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-emerald-500 h-2 rounded-full w-3/4"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-emerald-400">12</div>
                            <div className="text-slate-400 text-sm">Workouts</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-emerald-400">-3.2</div>
                            <div className="text-slate-400 text-sm">lbs Lost</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-emerald-400">95%</div>
                            <div className="text-slate-400 text-sm">Goal Met</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;