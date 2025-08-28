import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrainerProfiles = () => {
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  const trainers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Head Personal Trainer',
      specialties: ['HIIT', 'Weight Loss', 'Functional Training'],
      experience: '8 years',
      certifications: ['NASM-CPT', 'HIIT Specialist', 'Nutrition Coach'],
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `Sarah is our lead trainer with a passion for helping clients achieve their fitness goals through personalized HIIT and functional training programs. Her energetic approach and deep knowledge of exercise science make her one of our most sought-after trainers.`,
      achievements: [
        'Certified Nutrition Coach',
        'Former competitive athlete',
        '500+ successful transformations',
        'Featured in Fitness Magazine'
      ],
      availability: 'Mon-Fri: 6AM-2PM',
      rating: 4.9,
      reviews: 127
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      title: 'Strength & Conditioning Coach',
      specialties: ['Powerlifting', 'Bodybuilding', 'Sports Performance'],
      experience: '12 years',
      certifications: ['CSCS', 'USAPL Coach', 'Sports Nutrition'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `Mike brings over a decade of experience in strength training and sports performance. As a former powerlifting competitor, he understands what it takes to build serious strength and muscle mass while maintaining proper form and injury prevention.`,
      achievements: [
        'Former powerlifting champion',
        'Certified Strength & Conditioning Specialist',
        'Trained professional athletes',
        '10+ years coaching experience'
      ],
      availability: 'Tue-Sat: 7AM-3PM',
      rating: 4.8,
      reviews: 89
    },
    {
      id: 3,
      name: 'Emma Davis',
      title: 'Cardio & Weight Loss Specialist',
      specialties: ['Cardio Training', 'Weight Loss', 'Beginner Fitness'],
      experience: '6 years',
      certifications: ['ACE-CPT', 'Weight Management Specialist', 'Group Fitness'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `Emma specializes in creating sustainable fitness routines for beginners and those focused on weight loss. Her patient and encouraging approach helps clients build confidence while achieving lasting results through cardio and strength training combinations.`,
      achievements: [
        'Weight Management Specialist',
        'Group Fitness Instructor',
        '300+ weight loss success stories',
        'Wellness workshop speaker'
      ],
      availability: 'Mon-Thu: 9AM-5PM',
      rating: 4.9,
      reviews: 156
    },
    {
      id: 4,
      name: 'Lisa Chen',
      title: 'Yoga & Flexibility Coach',
      specialties: ['Yoga', 'Pilates', 'Flexibility', 'Mind-Body Connection'],
      experience: '10 years',
      certifications: ['RYT-500', 'Pilates Instructor', 'Meditation Teacher'],
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `Lisa brings a holistic approach to fitness, combining traditional yoga practices with modern flexibility training. Her classes focus on building strength, improving mobility, and creating a deeper mind-body connection for overall wellness.`,
      achievements: [
        '500-hour Yoga Teacher Training',
        'Certified Pilates Instructor',
        'Meditation workshop leader',
        'Published wellness author'
      ],
      availability: 'Wed-Sun: 8AM-4PM',
      rating: 5.0,
      reviews: 203
    },
    {
      id: 5,
      name: 'David Kim',
      title: 'Functional Movement Specialist',
      specialties: ['Functional Training', 'Injury Prevention', 'Mobility'],
      experience: '9 years',
      certifications: ['FMS', 'SFMA', 'Corrective Exercise Specialist'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `David focuses on functional movement patterns that translate to real-life activities. His expertise in corrective exercise and injury prevention makes him ideal for clients recovering from injuries or looking to improve their movement quality.`,
      achievements: [
        'Functional Movement Screen Certified',
        'Corrective Exercise Specialist',
        'Physical therapy background',
        'Movement workshop instructor'
      ],
      availability: 'Mon-Fri: 10AM-6PM',
      rating: 4.8,
      reviews: 94
    },
    {
      id: 6,
      name: 'Amanda Foster',
      title: 'HIIT & Circuit Training Expert',
      specialties: ['HIIT', 'Circuit Training', 'Metabolic Conditioning'],
      experience: '7 years',
      certifications: ['HIIT Specialist', 'Metabolic Conditioning', 'Group Fitness'],
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      bio: `Amanda is known for her high-energy HIIT classes that deliver maximum results in minimum time. Her creative circuit designs keep workouts challenging and fun while ensuring proper progression for all fitness levels.`,
      achievements: [
        'HIIT Certification Specialist',
        'Group Fitness Award Winner',
        'Metabolic training expert',
        'Fitness competition judge'
      ],
      availability: 'Tue-Sat: 5AM-1PM',
      rating: 4.9,
      reviews: 178
    }
  ];

  const openTrainerModal = (trainer) => {
    setSelectedTrainer(trainer);
  };

  const closeTrainerModal = () => {
    setSelectedTrainer(null);
  };

  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Our
            <span className="text-orange-600"> Expert Trainers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our certified trainers are passionate about helping you achieve your fitness goals with personalized guidance and expertise.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers?.map((trainer) => (
            <div
              key={trainer?.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Trainer Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={trainer?.image}
                  alt={trainer?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center space-x-1 mb-2">
                    <Icon name="Star" size={16} className="text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{trainer?.rating}</span>
                    <span className="text-sm opacity-80">({trainer?.reviews})</span>
                  </div>
                </div>
              </div>

              {/* Trainer Info */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{trainer?.name}</h3>
                  <p className="text-orange-600 font-semibold text-sm">{trainer?.title}</p>
                  <p className="text-gray-600 text-sm">{trainer?.experience} experience</p>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {trainer?.specialties?.slice(0, 3)?.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-center text-gray-600 mb-6">
                  <Icon name="Clock" size={16} className="mr-2" />
                  <span className="text-sm">{trainer?.availability}</span>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => openTrainerModal(trainer)}
                    iconName="User"
                    iconPosition="left"
                  >
                    View Profile
                  </Button>
                  <Button
                    variant="default"
                    fullWidth
                    className="bg-orange-600 hover:bg-orange-700"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Book Session
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trainer Modal */}
        {selectedTrainer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                {/* Close Button */}
                <button
                  onClick={closeTrainerModal}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <Icon name="X" size={20} />
                </button>

                {/* Trainer Header */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={selectedTrainer?.image}
                    alt={selectedTrainer?.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{selectedTrainer?.name}</h3>
                    <p className="text-orange-300 font-semibold">{selectedTrainer?.title}</p>
                    <div className="flex items-center space-x-1 mt-2">
                      <Icon name="Star" size={16} className="text-yellow-400 fill-current" />
                      <span className="font-semibold">{selectedTrainer?.rating}</span>
                      <span className="opacity-80">({selectedTrainer?.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Trainer Details */}
                <div className="p-6">
                  {/* Bio */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">About</h4>
                    <p className="text-gray-600 leading-relaxed">{selectedTrainer?.bio}</p>
                  </div>

                  {/* Specialties */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTrainer?.specialties?.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-lg"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedTrainer?.certifications?.map((cert, index) => (
                        <div key={index} className="flex items-center">
                          <Icon name="Award" size={16} className="text-orange-600 mr-2" />
                          <span className="text-gray-700 text-sm">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Achievements</h4>
                    <div className="space-y-2">
                      {selectedTrainer?.achievements?.map((achievement, index) => (
                        <div key={index} className="flex items-center">
                          <Icon name="CheckCircle" size={16} className="text-green-600 mr-2" />
                          <span className="text-gray-700 text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Availability</h4>
                    <div className="flex items-center text-gray-600">
                      <Icon name="Clock" size={16} className="mr-2" />
                      <span>{selectedTrainer?.availability}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      iconName="MessageCircle"
                      iconPosition="left"
                    >
                      Message
                    </Button>
                    <Button
                      variant="default"
                      className="flex-1 bg-orange-600 hover:bg-orange-700"
                      iconName="Calendar"
                      iconPosition="left"
                    >
                      Book Session
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TrainerProfiles;