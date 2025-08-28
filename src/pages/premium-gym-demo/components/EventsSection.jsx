import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const eventCategories = [
    { id: 'all', name: 'All Events', icon: 'Calendar' },
    { id: 'wellness', name: 'Wellness', icon: 'Heart' },
    { id: 'networking', name: 'Networking', icon: 'Users' },
    { id: 'fitness', name: 'Fitness', icon: 'Dumbbell' },
    { id: 'lifestyle', name: 'Lifestyle', icon: 'Wine' }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Executive Wellness Summit',
      category: 'wellness',
      date: '2025-01-15',
      time: '6:00 PM - 9:00 PM',
      location: 'Executive Lounge',
      description: 'Join leading wellness experts for an evening of insights on optimizing performance through holistic health approaches.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 25,
      maxAttendees: 30,
      price: 'Complimentary for members',
      featured: true,
      speakers: ['Dr. Michael Chen', 'Sarah Williams, RD', 'James Rodriguez']
    },
    {
      id: 2,
      title: 'Wine & Wellness Evening',
      category: 'lifestyle',
      date: '2025-01-22',
      time: '7:00 PM - 10:00 PM',
      location: 'Rooftop Terrace',
      description: 'An exclusive evening featuring premium wine tastings paired with discussions on maintaining balance in high-performance lifestyles.',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 18,
      maxAttendees: 20,
      price: '$150 per person',
      featured: false,
      speakers: ['Master Sommelier David Park', 'Wellness Coach Lisa Chen']
    },
    {
      id: 3,
      title: 'High-Performance Networking',
      category: 'networking',
      date: '2025-02-05',
      time: '6:30 PM - 9:00 PM',
      location: 'Private Dining Room',
      description: 'Connect with fellow high-achievers in an intimate setting designed for meaningful professional relationships.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 22,
      maxAttendees: 25,
      price: 'Complimentary for members',
      featured: false,
      speakers: ['CEO Panel Discussion', 'Entrepreneur Roundtable']
    },
    {
      id: 4,
      title: 'Elite Fitness Challenge',
      category: 'fitness',
      date: '2025-02-12',
      time: '8:00 AM - 12:00 PM',
      location: 'Main Training Floor',
      description: 'Quarterly fitness challenge designed to push limits and celebrate achievements with fellow elite members.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 35,
      maxAttendees: 40,
      price: 'Complimentary for members',
      featured: true,
      speakers: ['Olympic Trainer Marcus Thompson', 'Performance Coach Team']
    },
    {
      id: 5,
      title: 'Mindfulness & Meditation Retreat',
      category: 'wellness',
      date: '2025-02-20',
      time: '9:00 AM - 4:00 PM',
      location: 'Wellness Studio',
      description: 'Day-long retreat focusing on mental clarity, stress reduction, and peak performance through mindfulness practices.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 12,
      maxAttendees: 15,
      price: '$200 per person',
      featured: false,
      speakers: ['Meditation Master Yuki Tanaka', 'Stress Management Expert Dr. Smith']
    },
    {
      id: 6,
      title: 'Luxury Lifestyle Symposium',
      category: 'lifestyle',
      date: '2025-03-01',
      time: '5:00 PM - 8:00 PM',
      location: 'Executive Lounge',
      description: 'Explore the intersection of luxury, wellness, and performance with industry leaders and lifestyle experts.',
      image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      attendees: 28,
      maxAttendees: 35,
      price: '$100 per person',
      featured: false,
      speakers: ['Luxury Brand Executives', 'Lifestyle Design Experts']
    }
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? upcomingEvents 
    : upcomingEvents?.filter(event => event?.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section id="events" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Exclusive
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500"> Events</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Curated experiences designed for our distinguished members. From wellness seminars to networking galas, every event reflects our commitment to excellence.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center mb-12 space-x-2 space-y-2"
        >
          {eventCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category?.id
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 border border-gray-700'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {filteredEvents?.map((event, index) => (
            <motion.div
              key={event?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 ${
                event?.featured ? 'ring-2 ring-amber-400' : ''
              }`}
            >
              {/* Featured Badge */}
              {event?.featured && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                  Featured Event
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={event?.image}
                  alt={event?.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                
                {/* Attendee Count */}
                <div className="absolute bottom-4 right-4 bg-gray-900/80 text-white px-3 py-1 rounded-full text-sm">
                  {event?.attendees}/{event?.maxAttendees} attending
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 
                      className="text-2xl font-bold text-white mb-2"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {event?.title}
                    </h3>
                    <p className="text-amber-400 font-semibold capitalize">{event?.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-400 font-semibold">{event?.price}</div>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {event?.description}
                </p>

                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Icon name="Calendar" size={16} />
                    <span>{formatDate(event?.date)}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Icon name="Clock" size={16} />
                    <span>{event?.time}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Icon name="MapPin" size={16} />
                    <span>{event?.location}</span>
                  </div>
                </div>

                {/* Speakers */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-2">Featured Speakers:</h4>
                  <div className="flex flex-wrap gap-2">
                    {event?.speakers?.map((speaker, speakerIndex) => (
                      <span
                        key={speakerIndex}
                        className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full"
                      >
                        {speaker}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-400">
                    {event?.maxAttendees - event?.attendees} spots remaining
                  </div>
                  <Button
                    variant="default"
                    className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-gray-900 font-semibold"
                  >
                    Reserve Spot
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Calendar CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-amber-400 to-amber-500 rounded-3xl p-12">
            <h3 
              className="text-4xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Never Miss an Exclusive Event
            </h3>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Get priority access to all member events and be the first to know about special experiences designed for our elite community.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="default"
                size="lg"
                className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4"
                iconName="Calendar"
                iconPosition="left"
              >
                View Full Calendar
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4"
                iconName="Bell"
                iconPosition="left"
              >
                Event Notifications
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;