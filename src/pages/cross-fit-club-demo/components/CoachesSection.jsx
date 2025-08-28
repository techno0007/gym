import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CoachesSection = () => {
  const coaches = [
    {
      id: 1,
      name: "Marcus Steel",
      title: "Head Coach & Owner",
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      certifications: ["CF-L3", "USAW-L2", "FMS"],
      specialties: ["Olympic Lifting", "Strength & Conditioning", "Mobility"],
      experience: "8 Years",
      achievements: [
        "2019 CrossFit Games Regional Qualifier",
        "USAW National Championships Competitor",
        "500+ Athletes Coached"
      ],
      prs: {
        deadlift: "545 lbs",
        squat: "485 lbs",
        clean: "315 lbs",
        fran: "2:45"
      },
      bio: `Marcus founded Forge CrossFit with a mission to build a community of elite athletes. His background in Olympic weightlifting and years of competitive CrossFit experience make him one of the most sought-after coaches in the region.`
    },
    {
      id: 2,
      name: "Sarah Phoenix",
      title: "Lead Coach",
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      certifications: ["CF-L2", "Precision Nutrition", "Yoga RYT-200"],
      specialties: ["Gymnastics", "Nutrition Coaching", "Injury Prevention"],
      experience: "5 Years",
      achievements: [
        "2020 CrossFit Open Top 1% Worldwide",
        "Former Division 1 Gymnast",
        "300+ Athletes Transformed"
      ],
      prs: {
        deadlift: "365 lbs",
        squat: "285 lbs",
        snatch: "165 lbs",
        grace: "2:15"
      },
      bio: `Sarah brings a unique blend of gymnastics precision and CrossFit intensity to every class. Her focus on proper movement patterns and nutrition has helped hundreds of athletes reach their potential safely and effectively.`
    },
    {
      id: 3,
      name: "Jake Thunder",
      title: "Strength Coach",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      certifications: ["CF-L2", "CSCS", "Strongman Certified"],
      specialties: ["Powerlifting", "Strongman", "Mental Toughness"],
      experience: "6 Years",
      achievements: [
        "State Powerlifting Champion",
        "Strongman National Qualifier",
        "Military Veteran"
      ],
      prs: {
        deadlift: "635 lbs",
        squat: "565 lbs",
        bench: "405 lbs",
        murph: "38:45"
      },
      bio: `Jake's military background and competitive powerlifting experience bring discipline and intensity to every session. He specializes in building raw strength and mental resilience in athletes of all levels.`
    },
    {
      id: 4,
      name: "Emma Blaze",
      title: "Conditioning Coach",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      certifications: ["CF-L1", "Running Coach", "Endurance Specialist"],
      specialties: ["Endurance Training", "Running Mechanics", "Recovery"],
      experience: "4 Years",
      achievements: [
        "Boston Marathon Qualifier",
        "Ironman Finisher",
        "200+ Endurance Athletes Coached"
      ],
      prs: {
        deadlift: "315 lbs",
        squat: "245 lbs",
        marathon: "2:58:32",
        helen: "8:45"
      },
      bio: `Emma's endurance background brings a unique perspective to CrossFit conditioning. She helps athletes build the engine they need for both short intense workouts and longer endurance challenges.`
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-20 bg-black">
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
            ELITE COACHING STAFF
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Learn from the best. Our certified coaches bring years of experience, competition background, and unwavering dedication to your success.
          </p>
        </motion.div>

        {/* Coaches Grid */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {coaches?.map((coach) => (
            <motion.div 
              key={coach?.id}
              variants={cardVariants}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500">
                      <Image
                        src={coach?.image}
                        alt={coach?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                      <Icon name="Zap" size={16} color="white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-black text-white mb-1">{coach?.name}</h3>
                    <p className="text-red-500 font-bold mb-3">{coach?.title}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Icon name="Award" size={16} />
                        <span>{coach?.experience}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Users" size={16} />
                        <span>Expert Level</span>
                      </div>
                    </div>
                    
                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {coach?.certifications?.map((cert, index) => (
                        <span 
                          key={index}
                          className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-xs font-bold"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  {coach?.bio}
                </p>

                {/* Specialties */}
                <div className="mb-6">
                  <h4 className="text-white font-bold mb-3 flex items-center">
                    <Icon name="Target" size={16} className="mr-2 text-red-500" />
                    Specialties
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {coach?.specialties?.map((specialty, index) => (
                      <span 
                        key={index}
                        className="bg-gray-800 text-gray-300 px-3 py-1 rounded-lg text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* PRs */}
                <div className="mb-6">
                  <h4 className="text-white font-bold mb-3 flex items-center">
                    <Icon name="Trophy" size={16} className="mr-2 text-yellow-500" />
                    Personal Records
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(coach?.prs)?.map(([exercise, weight]) => (
                      <div key={exercise} className="bg-gray-800/50 p-3 rounded-lg">
                        <div className="text-gray-400 text-xs uppercase tracking-wide">{exercise}</div>
                        <div className="text-white font-bold">{weight}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-white font-bold mb-3 flex items-center">
                    <Icon name="Medal" size={16} className="mr-2 text-blue-500" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {coach?.achievements?.map((achievement, index) => (
                      <li key={index} className="text-gray-300 text-sm flex items-start">
                        <Icon name="ChevronRight" size={14} className="mr-2 mt-0.5 text-red-500 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Button 
                  variant="outline" 
                  fullWidth
                  className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Book Session with {coach?.name?.split(' ')?.[0]}
                </Button>
              </div>
            </motion.div>
          ))}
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
              READY TO TRAIN WITH THE BEST?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our coaches are here to guide you every step of the way. From your first day to competition prep, we've got the expertise to get you there.
            </p>
            <Button 
              variant="default" 
              size="lg"
              className="bg-red-600 hover:bg-red-700"
              iconName="Users"
              iconPosition="left"
            >
              Meet Our Team
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoachesSection;