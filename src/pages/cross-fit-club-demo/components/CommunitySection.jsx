import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunitySection = () => {
  const [activeTab, setActiveTab] = useState('spotlights');

  const memberSpotlights = [
    {
      id: 1,
      name: "Jennifer Martinez",
      age: 34,
      memberSince: "2022",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      transformation: {
        before: "Never stepped foot in a gym",
        after: "Deadlifts 275lbs, completed first competition"
      },
      story: `"I was intimidated by CrossFit at first, but the community here made me feel welcome from day one. Now I'm stronger than I ever imagined possible and have made lifelong friends."`,
      achievements: ["Lost 35 lbs", "Gained 15 lbs muscle", "Completed 3 competitions"],
      favoriteWOD: "Fran"
    },
    {
      id: 2,
      name: "David Chen",
      age: 28,
      memberSince: "2021",
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      transformation: {
        before: "Desk job, no fitness routine",
        after: "Regional qualifier, full-time athlete"
      },
      story: `"CrossFit changed my life completely. I went from being sedentary to qualifying for regionals. The coaches here saw potential in me that I didn't even know existed."`,
      achievements: ["Regional Qualifier 2024", "300+ lb clean & jerk", "Sub-3 Fran"],
      favoriteWOD: "Murph"
    },
    {
      id: 3,
      name: "Lisa Thompson",
      age: 42,
      memberSince: "2020",
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      transformation: {
        before: "Recovering from injury, low confidence",
        after: "Stronger than in her 20s, coaching others"
      },
      story: `"After my back injury, I thought my active days were over. CrossFit not only got me back to full health but made me stronger than I was in my twenties. Now I help other members on their journey."`,
      achievements: ["Back to full health", "Became L1 trainer", "Masters division competitor"],
      favoriteWOD: "Grace"
    }
  ];

  const competitions = [
    {
      id: 1,
      name: "Forge Open 2024",
      date: "March 15, 2024",
      type: "Internal Competition",
      participants: 85,
      image: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      results: [
        { division: "Men RX", winner: "Marcus Steel", score: "485 pts" },
        { division: "Women RX", winner: "Sarah Phoenix", score: "462 pts" },
        { division: "Men Scaled", winner: "David Chen", score: "398 pts" },
        { division: "Women Scaled", winner: "Jennifer Martinez", score: "376 pts" }
      ]
    },
    {
      id: 2,
      name: "Regional Qualifier",
      date: "February 8, 2024",
      type: "CrossFit Games Qualifier",
      participants: 12,
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      results: [
        { division: "Men Individual", winner: "David Chen", score: "Top 10%" },
        { division: "Women Individual", winner: "Sarah Phoenix", score: "Top 15%" },
        { division: "Masters 40+", winner: "Lisa Thompson", score: "Top 20%" }
      ]
    }
  ];

  const challenges = [
    {
      id: 1,
      name: "December Deadlift Challenge",
      description: "Accumulate 50,000 lbs in deadlifts throughout December",
      startDate: "Dec 1, 2024",
      endDate: "Dec 31, 2024",
      participants: 42,
      progress: 75,
      prize: "$500 Rogue Gift Card",
      leaderboard: [
        { name: "Jake Thunder", progress: "48,500 lbs" },
        { name: "Marcus Steel", progress: "46,200 lbs" },
        { name: "David Chen", progress: "43,800 lbs" }
      ]
    },
    {
      id: 2,
      name: "New Year Burpee Blast",
      description: "Complete 2,025 burpees in January 2025",
      startDate: "Jan 1, 2025",
      endDate: "Jan 31, 2025",
      participants: 38,
      progress: 0,
      prize: "Free Month Membership",
      leaderboard: []
    }
  ];

  const socialFeed = [
    {
      id: 1,
      user: "forge_crossfit",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      caption: "Beast mode activated! 💪 Today\'s WOD had everyone pushing their limits. Proud of this community! #ForgeCrossFit #BeastMode",
      likes: 127,
      comments: 23,
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      user: "jennifer_m_fit",
      image: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      caption: "PR day! Finally hit that 275lb deadlift I've been chasing. Thank you @forge_crossfit family for the support! 🔥",
      likes: 89,
      comments: 15,
      timestamp: "5 hours ago"
    },
    {
      id: 3,
      user: "david_chen_cf",
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      caption: "Competition prep is no joke, but having this team behind me makes all the difference. Regional bound! 🏆",
      likes: 156,
      comments: 31,
      timestamp: "1 day ago"
    }
  ];

  const tabs = [
    { id: 'spotlights', name: 'Member Spotlights', icon: 'Star' },
    { id: 'competitions', name: 'Competitions', icon: 'Trophy' },
    { id: 'challenges', name: 'Challenges', icon: 'Target' },
    { id: 'social', name: 'Social Feed', icon: 'Instagram' }
  ];

  return (
    <section className="py-20 bg-gray-900">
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
            FORGE COMMUNITY
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            More than a gym - we're a family. Celebrate victories, support each other through challenges, and grow stronger together.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex flex-wrap justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-black/50 rounded-lg p-2 flex flex-wrap gap-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-bold text-sm transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-red-600 text-white' :'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="hidden sm:inline">{tab?.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Member Spotlights */}
          {activeTab === 'spotlights' && (
            <div className="grid lg:grid-cols-3 gap-8">
              {memberSpotlights?.map((member) => (
                <div key={member?.id} className="bg-black/50 rounded-2xl overflow-hidden border border-gray-800">
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-red-500">
                        <Image
                          src={member?.image}
                          alt={member?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{member?.name}</h3>
                        <p className="text-gray-400 text-sm">Age {member?.age} • Member since {member?.memberSince}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-red-500 font-bold mb-2">Transformation</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={14} className="text-gray-500 mt-0.5" />
                          <span className="text-gray-400">Before: {member?.transformation?.before}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={14} className="text-red-500 mt-0.5" />
                          <span className="text-white">After: {member?.transformation?.after}</span>
                        </div>
                      </div>
                    </div>

                    <blockquote className="text-gray-300 text-sm italic mb-6 border-l-2 border-red-500 pl-4">
                      {member?.story}
                    </blockquote>

                    <div className="mb-6">
                      <h4 className="text-white font-bold mb-3">Key Achievements</h4>
                      <div className="space-y-2">
                        {member?.achievements?.map((achievement, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Icon name="CheckCircle" size={14} className="text-green-500" />
                            <span className="text-gray-300 text-sm">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-800/50 p-3 rounded-lg">
                      <span className="text-gray-400 text-xs">Favorite WOD:</span>
                      <span className="text-red-500 font-bold ml-2">{member?.favoriteWOD}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Competitions */}
          {activeTab === 'competitions' && (
            <div className="space-y-8">
              {competitions?.map((competition) => (
                <div key={competition?.id} className="bg-black/50 rounded-2xl overflow-hidden border border-gray-800">
                  <div className="grid lg:grid-cols-3 gap-6 p-8">
                    <div className="lg:col-span-1">
                      <div className="rounded-lg overflow-hidden mb-4">
                        <Image
                          src={competition?.image}
                          alt={competition?.name}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-white font-black text-xl">{competition?.name}</h3>
                        <p className="text-red-500 font-bold">{competition?.type}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Icon name="Calendar" size={14} />
                            <span>{competition?.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="Users" size={14} />
                            <span>{competition?.participants} athletes</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:col-span-2">
                      <h4 className="text-white font-bold text-lg mb-4 flex items-center">
                        <Icon name="Trophy" size={20} className="mr-2 text-yellow-500" />
                        Results
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {competition?.results?.map((result, index) => (
                          <div key={index} className="bg-gray-800/50 p-4 rounded-lg">
                            <div className="text-gray-400 text-sm mb-1">{result?.division}</div>
                            <div className="text-white font-bold">{result?.winner}</div>
                            <div className="text-red-500 text-sm">{result?.score}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Challenges */}
          {activeTab === 'challenges' && (
            <div className="space-y-8">
              {challenges?.map((challenge) => (
                <div key={challenge?.id} className="bg-black/50 rounded-2xl border border-gray-800 p-8">
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-white font-black text-2xl mb-2">{challenge?.name}</h3>
                          <p className="text-gray-300 mb-4">{challenge?.description}</p>
                          <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Icon name="Calendar" size={14} />
                              <span>{challenge?.startDate} - {challenge?.endDate}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Users" size={14} />
                              <span>{challenge?.participants} participants</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm">
                            {challenge?.prize}
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-bold">Overall Progress</span>
                          <span className="text-red-500 font-bold">{challenge?.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-3">
                          <div 
                            className="bg-red-600 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${challenge?.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Leaderboard */}
                    <div>
                      <h4 className="text-white font-bold mb-4 flex items-center">
                        <Icon name="Trophy" size={16} className="mr-2 text-yellow-500" />
                        Leaderboard
                      </h4>
                      {challenge?.leaderboard?.length > 0 ? (
                        <div className="space-y-3">
                          {challenge?.leaderboard?.map((entry, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                  index === 0 ? 'bg-yellow-500 text-black' :
                                  index === 1 ? 'bg-gray-400 text-black': 'bg-amber-600 text-white'
                                }`}>
                                  {index + 1}
                                </div>
                                <span className="text-white font-medium text-sm">{entry?.name}</span>
                              </div>
                              <span className="text-red-500 font-bold text-sm">{entry?.progress}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Icon name="Clock" size={32} className="text-gray-600 mx-auto mb-2" />
                          <p className="text-gray-400">Challenge starts soon!</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Social Feed */}
          {activeTab === 'social' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialFeed?.map((post) => (
                <div key={post?.id} className="bg-black/50 rounded-2xl overflow-hidden border border-gray-800">
                  <div className="aspect-square">
                    <Image
                      src={post?.image}
                      alt="Social post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Icon name="Instagram" size={16} className="text-pink-500" />
                      <span className="text-white font-bold text-sm">@{post?.user}</span>
                      <span className="text-gray-500 text-xs">• {post?.timestamp}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">{post?.caption}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Icon name="Heart" size={14} />
                        <span>{post?.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={14} />
                        <span>{post?.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-red-600/10 border border-red-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-black text-white mb-4">
              BECOME PART OF THE FORGE FAMILY
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join a community that celebrates every victory, supports through every challenge, and grows stronger together every day.
            </p>
            <Button 
              variant="default" 
              size="lg"
              className="bg-red-600 hover:bg-red-700"
              iconName="Users"
              iconPosition="left"
            >
              Join Our Community
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitySection;