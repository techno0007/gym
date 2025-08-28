import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessStoriesSection = () => {
  const [activeStory, setActiveStory] = useState(0);

  const successStories = [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 34,
      occupation: "Marketing Manager",
      beforeImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      afterImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      goal: "Weight Loss & Strength",
      duration: "6 months",
      results: {
        weightLoss: "35 lbs",
        bodyFat: "-12%",
        strength: "+40%"
      },
      testimonial: `Working with Alex has been life-changing. I never thought I could achieve these results. The personalized approach and constant support made all the difference. I'm stronger, more confident, and healthier than I've ever been.`,
      achievements: ["Lost 35 pounds", "Completed first 5K", "Deadlifted bodyweight", "Improved sleep quality"]
    },
    {
      id: 2,
      name: "Michael Chen",
      age: 28,
      occupation: "Software Engineer",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      afterImage: "https://images.unsplash.com/photo-1583341612074-ccea5cd64f6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      goal: "Muscle Building",
      duration: "8 months",
      results: {
        muscleGain: "25 lbs",
        bodyFat: "-8%",
        strength: "+65%"
      },
      testimonial: `Alex helped me transform from a skinny guy to someone with real muscle and strength. The progressive programming and nutrition guidance were spot on. I finally have the physique I always wanted.`,
      achievements: ["Gained 25 lbs muscle", "Bench pressed 225 lbs", "Improved posture", "Increased energy levels"]
    },
    {
      id: 3,
      name: "Lisa Rodriguez",
      age: 42,
      occupation: "Teacher",
      beforeImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      afterImage: "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      goal: "Overall Fitness",
      duration: "4 months",
      results: {
        weightLoss: "20 lbs",
        endurance: "+50%",
        flexibility: "+30%"
      },
      testimonial: `After years of being sedentary, Alex helped me rediscover my love for fitness. The workouts are challenging but achievable, and I feel 10 years younger. My energy levels are through the roof!`,
      achievements: ["Lost 20 pounds", "Ran first 10K", "Improved flexibility", "Better work-life balance"]
    }
  ];

  const testimonials = [
    {
      name: "David Thompson",
      role: "Business Owner",
      rating: 5,
      text: "Alex's expertise and dedication are unmatched. He doesn't just train you; he educates you about fitness and nutrition. Best investment I've made in my health.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Jennifer Park",
      role: "Nurse",
      rating: 5,
      text: "The personalized approach made all the difference. Alex understood my busy schedule and created workouts that fit my life. Results speak for themselves!",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Robert Kim",
      role: "Retired",
      rating: 5,
      text: "At 65, I thought my best days were behind me. Alex proved me wrong. I'm stronger and more active now than I was 10 years ago. Highly recommend!",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Trophy" size={16} />
            <span>Client Success Stories</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Real Results, Real People
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how personalized training has transformed the lives of clients just like you.
          </p>
        </div>

        {/* Featured Success Story */}
        <div className="bg-gradient-to-br from-slate-900 to-emerald-900 rounded-3xl p-8 lg:p-12 mb-16 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-6">
                {successStories?.map((story, index) => (
                  <button
                    key={story?.id}
                    onClick={() => setActiveStory(index)}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                      activeStory === index ? 'border-emerald-400 scale-110' : 'border-white/30'
                    }`}
                  >
                    <Image
                      src={story?.afterImage}
                      alt={story?.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-2">{successStories?.[activeStory]?.name}</h3>
                <p className="text-emerald-400 mb-4">
                  {successStories?.[activeStory]?.occupation} • Age {successStories?.[activeStory]?.age}
                </p>
                <div className="flex items-center space-x-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-400">
                      {successStories?.[activeStory]?.results?.weightLoss || successStories?.[activeStory]?.results?.muscleGain}
                    </div>
                    <div className="text-sm text-white/80">
                      {successStories?.[activeStory]?.results?.weightLoss ? 'Weight Lost' : 'Muscle Gained'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-400">
                      {successStories?.[activeStory]?.results?.bodyFat}
                    </div>
                    <div className="text-sm text-white/80">Body Fat</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-400">
                      {successStories?.[activeStory]?.results?.strength || successStories?.[activeStory]?.results?.endurance}
                    </div>
                    <div className="text-sm text-white/80">
                      {successStories?.[activeStory]?.results?.strength ? 'Strength' : 'Endurance'}
                    </div>
                  </div>
                </div>
              </div>

              <blockquote className="text-lg leading-relaxed italic">
                "{successStories?.[activeStory]?.testimonial}"
              </blockquote>

              <div className="space-y-2">
                <h4 className="font-semibold text-emerald-400">Key Achievements:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {successStories?.[activeStory]?.achievements?.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="Check" size={16} color="#10b981" />
                      <span className="text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Before/After Images */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="relative overflow-hidden rounded-2xl mb-3">
                    <Image
                      src={successStories?.[activeStory]?.beforeImage}
                      alt={`${successStories?.[activeStory]?.name} before`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Before
                    </div>
                  </div>
                  <p className="text-white/80 text-sm">Starting Point</p>
                </div>
                <div className="text-center">
                  <div className="relative overflow-hidden rounded-2xl mb-3">
                    <Image
                      src={successStories?.[activeStory]?.afterImage}
                      alt={`${successStories?.[activeStory]?.name} after`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      After
                    </div>
                  </div>
                  <p className="text-white/80 text-sm">
                    After {successStories?.[activeStory]?.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials?.map((testimonial, index) => (
            <div key={index} className="bg-slate-50 rounded-2xl p-8">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} color="#f59e0b" className="fill-current" />
                ))}
              </div>
              <blockquote className="text-slate-700 mb-6 leading-relaxed">
                "{testimonial?.text}"
              </blockquote>
              <div className="flex items-center space-x-3">
                <Image
                  src={testimonial?.image}
                  alt={testimonial?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial?.name}</div>
                  <div className="text-slate-600 text-sm">{testimonial?.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of clients who have transformed their lives with personalized training programs.
          </p>
          <Button 
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Start Your Transformation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesSection;