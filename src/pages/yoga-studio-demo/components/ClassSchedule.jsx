import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ClassSchedule = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const classes = {
    Monday: [
      {
        id: 1,
        name: 'Morning Vinyasa Flow',
        time: '7:00 AM - 8:00 AM',
        instructor: 'Sarah Chen',
        instructorImage: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
        level: 'Intermediate',
        duration: '60 min',
        spots: 8,
        maxSpots: 15,
        description: 'Dynamic flow connecting breath with movement to energize your morning.'
      },
      {
        id: 2,
        name: 'Hatha Yoga Basics',
        time: '9:30 AM - 10:30 AM',
        instructor: 'Michael Rodriguez',
        instructorImage: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',
        level: 'Beginner',
        duration: '60 min',
        spots: 12,
        maxSpots: 20,
        description: 'Gentle introduction to yoga postures with focus on alignment and breathing.'
      },
      {
        id: 3,
        name: 'Restorative Yoga',
        time: '6:00 PM - 7:15 PM',
        instructor: 'Emma Thompson',
        instructorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
        level: 'All',
        duration: '75 min',
        spots: 5,
        maxSpots: 12,
        description: 'Deep relaxation using props to support the body in restful poses.'
      }
    ],
    Tuesday: [
      {
        id: 4,
        name: 'Power Yoga',
        time: '6:30 AM - 7:30 AM',
        instructor: 'David Kim',
        instructorImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
        level: 'Advanced',
        duration: '60 min',
        spots: 3,
        maxSpots: 15,
        description: 'Vigorous, fitness-based approach to vinyasa-style yoga.'
      },
      {
        id: 5,
        name: 'Yin Yoga',
        time: '7:00 PM - 8:30 PM',
        instructor: 'Lisa Park',
        instructorImage: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
        level: 'All',
        duration: '90 min',
        spots: 7,
        maxSpots: 15,
        description: 'Slow-paced practice with poses held for longer periods.'
      }
    ],
    Wednesday: [
      {
        id: 6,
        name: 'Meditation & Mindfulness',
        time: '8:00 AM - 8:45 AM',
        instructor: 'Sarah Chen',
        instructorImage: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
        level: 'All',
        duration: '45 min',
        spots: 15,
        maxSpots: 25,
        description: 'Guided meditation practice to cultivate inner peace and awareness.'
      }
    ],
    Thursday: [
      {
        id: 7,
        name: 'Prenatal Yoga',
        time: '10:00 AM - 11:00 AM',
        instructor: 'Emma Thompson',
        instructorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
        level: 'Beginner',
        duration: '60 min',
        spots: 6,
        maxSpots: 10,
        description: 'Safe and nurturing practice designed for expecting mothers.'
      }
    ],
    Friday: [
      {
        id: 8,
        name: 'Ashtanga Primary Series',
        time: '6:00 AM - 7:30 AM',
        instructor: 'David Kim',
        instructorImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
        level: 'Advanced',
        duration: '90 min',
        spots: 2,
        maxSpots: 12,
        description: 'Traditional sequence of poses practiced in a specific order.'
      }
    ],
    Saturday: [
      {
        id: 9,
        name: 'Community Flow',
        time: '9:00 AM - 10:30 AM',
        instructor: 'Michael Rodriguez',
        instructorImage: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',
        level: 'All',
        duration: '90 min',
        spots: 10,
        maxSpots: 30,
        description: 'All-levels class focusing on building community and joy in practice.'
      }
    ],
    Sunday: [
      {
        id: 10,
        name: 'Gentle Sunday Flow',
        time: '10:00 AM - 11:15 AM',
        instructor: 'Lisa Park',
        instructorImage: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
        level: 'Beginner',
        duration: '75 min',
        spots: 8,
        maxSpots: 20,
        description: 'Slow, mindful practice perfect for starting your week with intention.'
      }
    ]
  };

  const filteredClasses = classes?.[selectedDay]?.filter(cls => 
    selectedLevel === 'All' || cls?.level === selectedLevel
  ) || [];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-amber-100 text-amber-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getAvailabilityStatus = (spots, maxSpots) => {
    const percentage = (spots / maxSpots) * 100;
    if (percentage <= 20) return { text: 'Almost Full', color: 'text-red-600' };
    if (percentage <= 50) return { text: 'Limited Spots', color: 'text-amber-600' };
    return { text: 'Available', color: 'text-green-600' };
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-4">
            Class Schedule
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Find Your Perfect
            <span className="block text-green-600 italic">Practice Time</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our diverse range of classes designed to meet you wherever you are in your yoga journey.
          </p>
        </div>

        {/* Day and Level Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
            {/* Day Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {days?.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedDay === day
                      ? 'bg-green-600 text-white shadow-elevation'
                      : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-700 border border-gray-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Level Filter */}
            <div className="flex gap-2">
              {levels?.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedLevel === level
                      ? 'bg-amber-500 text-white shadow-elevation'
                      : 'bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-700 border border-gray-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredClasses?.map((cls) => {
            const availability = getAvailabilityStatus(cls?.spots, cls?.maxSpots);
            
            return (
              <div key={cls?.id} className="bg-white rounded-2xl shadow-elevation hover:shadow-elevation-lg transition-all duration-300 overflow-hidden group">
                <div className="p-6">
                  {/* Class Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                        {cls?.name}
                      </h3>
                      <div className="flex items-center text-gray-600 mb-2">
                        <Icon name="Clock" size={16} className="mr-2" />
                        <span className="text-sm">{cls?.time}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Icon name="Timer" size={16} className="mr-2" />
                        <span className="text-sm">{cls?.duration}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(cls?.level)}`}>
                      {cls?.level}
                    </span>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={cls?.instructorImage}
                        alt={cls?.instructor}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{cls?.instructor}</div>
                      <div className="text-xs text-gray-500">Instructor</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {cls?.description}
                  </p>

                  {/* Availability */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Icon name="Users" size={16} className="mr-2 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {cls?.spots} of {cls?.maxSpots} spots
                      </span>
                    </div>
                    <span className={`text-sm font-medium ${availability?.color}`}>
                      {availability?.text}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(cls?.spots / cls?.maxSpots) * 100}%` }}
                    ></div>
                  </div>

                  {/* Book Button */}
                  <Button
                    variant={cls?.spots < cls?.maxSpots ? "default" : "outline"}
                    fullWidth
                    disabled={cls?.spots >= cls?.maxSpots}
                    className={cls?.spots < cls?.maxSpots ? "bg-green-600 hover:bg-green-700" : ""}
                    iconName={cls?.spots < cls?.maxSpots ? "Calendar" : "Clock"}
                    iconPosition="left"
                    iconSize={16}
                  >
                    {cls?.spots < cls?.maxSpots ? "Book Now" : "Join Waitlist"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredClasses?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Calendar" size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Classes Available</h3>
            <p className="text-gray-600">
              No classes match your current filters for {selectedDay}. Try selecting a different day or level.
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-600 to-amber-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-serif mb-4">New to Yoga?</h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Join our beginner-friendly classes and discover the transformative power of yoga in a supportive environment.
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-green-700"
              iconName="Heart"
              iconPosition="left"
              iconSize={20}
            >
              Start Your Journey
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClassSchedule;