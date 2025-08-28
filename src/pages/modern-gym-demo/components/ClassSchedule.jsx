import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ClassSchedule = () => {
  const [selectedDay, setSelectedDay] = useState('monday');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const days = [
    { id: 'monday', name: 'Mon', date: '28' },
    { id: 'tuesday', name: 'Tue', date: '29' },
    { id: 'wednesday', name: 'Wed', date: '30' },
    { id: 'thursday', name: 'Thu', date: '31' },
    { id: 'friday', name: 'Fri', date: '1' },
    { id: 'saturday', name: 'Sat', date: '2' },
    { id: 'sunday', name: 'Sun', date: '3' }
  ];

  const categories = [
    { id: 'all', name: 'All Classes', icon: 'Grid3x3' },
    { id: 'strength', name: 'Strength', icon: 'Dumbbell' },
    { id: 'cardio', name: 'Cardio', icon: 'Heart' },
    { id: 'hiit', name: 'HIIT', icon: 'Zap' },
    { id: 'yoga', name: 'Yoga', icon: 'Flower' },
    { id: 'dance', name: 'Dance', icon: 'Music' }
  ];

  const classes = {
    monday: [
      {
        id: 1,
        name: 'Morning HIIT Blast',
        instructor: 'Sarah Johnson',
        time: '6:00 AM - 7:00 AM',
        category: 'hiit',
        level: 'Intermediate',
        spots: 8,
        maxSpots: 15,
        duration: 60,
        description: 'High-intensity interval training to kickstart your day'
      },
      {
        id: 2,
        name: 'Strength & Conditioning',
        instructor: 'Mike Rodriguez',
        time: '8:00 AM - 9:30 AM',
        category: 'strength',
        level: 'All Levels',
        spots: 12,
        maxSpots: 20,
        duration: 90,
        description: 'Build muscle and improve functional strength'
      },
      {
        id: 3,
        name: 'Cardio Burn',
        instructor: 'Emma Davis',
        time: '12:00 PM - 1:00 PM',
        category: 'cardio',
        level: 'Beginner',
        spots: 5,
        maxSpots: 25,
        duration: 60,
        description: 'Fat-burning cardio workout for all fitness levels'
      },
      {
        id: 4,
        name: 'Power Yoga Flow',
        instructor: 'Lisa Chen',
        time: '6:00 PM - 7:15 PM',
        category: 'yoga',
        level: 'Intermediate',
        spots: 3,
        maxSpots: 18,
        duration: 75,
        description: 'Dynamic yoga sequence to build strength and flexibility'
      },
      {
        id: 5,
        name: 'Zumba Dance Fitness',
        instructor: 'Carlos Martinez',
        time: '7:30 PM - 8:30 PM',
        category: 'dance',
        level: 'All Levels',
        spots: 15,
        maxSpots: 30,
        duration: 60,
        description: 'Fun dance workout with Latin-inspired moves'
      }
    ],
    tuesday: [
      {
        id: 6,
        name: 'CrossFit Fundamentals',
        instructor: 'Jake Wilson',
        time: '6:30 AM - 7:30 AM',
        category: 'strength',
        level: 'Beginner',
        spots: 6,
        maxSpots: 12,
        duration: 60,
        description: 'Learn the basics of CrossFit movements'
      },
      {
        id: 7,
        name: 'Spin Class',
        instructor: 'Rachel Green',
        time: '9:00 AM - 10:00 AM',
        category: 'cardio',
        level: 'All Levels',
        spots: 10,
        maxSpots: 25,
        duration: 60,
        description: 'High-energy indoor cycling workout'
      }
    ],
    wednesday: [
      {
        id: 8,
        name: 'Functional Training',
        instructor: 'David Kim',
        time: '7:00 AM - 8:00 AM',
        category: 'strength',
        level: 'Intermediate',
        spots: 7,
        maxSpots: 15,
        duration: 60,
        description: 'Real-world movement patterns for daily life'
      }
    ],
    thursday: [
      {
        id: 9,
        name: 'HIIT Circuit',
        instructor: 'Amanda Foster',
        time: '6:00 AM - 7:00 AM',
        category: 'hiit',
        level: 'Advanced',
        spots: 4,
        maxSpots: 12,
        duration: 60,
        description: 'Intense circuit training for maximum results'
      }
    ],
    friday: [
      {
        id: 10,
        name: 'Friday Flow Yoga',
        instructor: 'Maya Patel',
        time: '6:30 PM - 7:45 PM',
        category: 'yoga',
        level: 'All Levels',
        spots: 8,
        maxSpots: 20,
        duration: 75,
        description: 'Relaxing yoga flow to end the week'
      }
    ],
    saturday: [
      {
        id: 11,
        name: 'Weekend Warrior HIIT',
        instructor: 'Tom Anderson',
        time: '9:00 AM - 10:30 AM',
        category: 'hiit',
        level: 'All Levels',
        spots: 12,
        maxSpots: 20,
        duration: 90,
        description: 'Extended HIIT session for weekend warriors'
      }
    ],
    sunday: [
      {
        id: 12,
        name: 'Sunday Stretch & Restore',
        instructor: 'Jennifer Lee',
        time: '10:00 AM - 11:00 AM',
        category: 'yoga',
        level: 'All Levels',
        spots: 15,
        maxSpots: 25,
        duration: 60,
        description: 'Gentle stretching and recovery session'
      }
    ]
  };

  const filteredClasses = (classes?.[selectedDay] || [])?.filter(
    cls => selectedCategory === 'all' || cls?.category === selectedCategory
  );

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getCategoryIcon = (category) => {
    const categoryData = categories?.find(cat => cat?.id === category);
    return categoryData ? categoryData?.icon : 'Activity';
  };

  return (
    <section id="classes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Class
            <span className="text-orange-600"> Schedule</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our expert-led classes designed to challenge and inspire you. Real-time availability and easy booking.
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {days?.map((day) => (
            <button
              key={day?.id}
              onClick={() => setSelectedDay(day?.id)}
              className={`flex flex-col items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                selectedDay === day?.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="text-sm font-semibold">{day?.name}</span>
              <span className="text-lg font-bold">{day?.date}</span>
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 ${
                selectedCategory === category?.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="text-sm font-medium">{category?.name}</span>
            </button>
          ))}
        </div>

        {/* Classes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses?.map((classItem) => (
            <div
              key={classItem?.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Class Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Icon name={getCategoryIcon(classItem?.category)} size={24} className="text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{classItem?.name}</h3>
                    <p className="text-gray-600 text-sm">{classItem?.instructor}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(classItem?.level)}`}>
                  {classItem?.level}
                </span>
              </div>

              {/* Class Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <Icon name="Clock" size={16} className="mr-2" />
                  <span className="text-sm">{classItem?.time}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <Icon name="Users" size={16} className="mr-2" />
                  <span className="text-sm">
                    {classItem?.spots} spots available of {classItem?.maxSpots}
                  </span>
                </div>

                <div className="flex items-center text-gray-600">
                  <Icon name="Timer" size={16} className="mr-2" />
                  <span className="text-sm">{classItem?.duration} minutes</span>
                </div>

                <p className="text-gray-600 text-sm">{classItem?.description}</p>
              </div>

              {/* Availability Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Availability</span>
                  <span>{classItem?.spots}/{classItem?.maxSpots}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      classItem?.spots > classItem?.maxSpots * 0.5
                        ? 'bg-green-500'
                        : classItem?.spots > classItem?.maxSpots * 0.2
                        ? 'bg-yellow-500' :'bg-red-500'
                    }`}
                    style={{ width: `${(classItem?.spots / classItem?.maxSpots) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Book Button */}
              <Button
                variant={classItem?.spots > 0 ? "default" : "outline"}
                fullWidth
                disabled={classItem?.spots === 0}
                className={classItem?.spots > 0 ? "bg-orange-600 hover:bg-orange-700" : ""}
                iconName={classItem?.spots > 0 ? "Calendar" : "Clock"}
                iconPosition="left"
              >
                {classItem?.spots > 0 ? 'Book Now' : 'Waitlist'}
              </Button>
            </div>
          ))}
        </div>

        {filteredClasses?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Calendar" size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No classes scheduled</h3>
            <p className="text-gray-500">Check back later or select a different day.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClassSchedule;