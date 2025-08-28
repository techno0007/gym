import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { convertAndFormatToINRSymbol, getRandomIndianName } from '../../../utils/currencyUtils';

const WorkshopsSection = () => {
  const workshops = [
    {
      id: 1,
      title: 'Mindful Eating Workshop',
      subtitle: 'Nourish Your Body & Soul',
      date: 'September 15, 2024',
      time: '2:00 PM - 5:00 PM',
      duration: '3 hours',
      instructor: 'Priya Patel & Guest Nutritionist',
      price: 85,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      category: 'Wellness',
      level: 'All Levels',
      spots: 8,
      maxSpots: 15,
      description: `Discover the ancient practice of mindful eating and its profound connection to yoga philosophy. This transformative workshop combines meditation, gentle movement, and conscious eating practices.`,
      highlights: [
        'Understanding hunger and satiety cues',
        'Meditation practices for mindful eating',
        'Yoga poses for digestion',
        'Healthy recipe sharing',
        'Take-home mindfulness guide'
      ],
      whatToExpect: `You'll learn practical techniques to transform your relationship with food, reduce stress-related eating, and cultivate gratitude for nourishment. Includes a healthy meal prepared with intention.`
    },
    {
      id: 2,
      title: 'Chakra Balancing Journey',subtitle: 'Align Your Energy Centers',date: 'September 22, 2024',time: '10:00 AM - 4:00 PM',duration: '6 hours',instructor: 'Meera Sharma',price: 120,image: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',category: 'Energy Work',level: 'Intermediate',
      spots: 3,
      maxSpots: 12,
      description: `Embark on a deep journey through the seven chakras using yoga, meditation, sound healing, and energy work to restore balance and vitality to your entire being.`,
      highlights: [
        'Complete chakra assessment','Specific yoga sequences for each chakra','Crystal healing meditation','Sound bath with singing bowls','Personal chakra balancing kit'
      ],
      whatToExpected: `Experience profound shifts in energy as we work through blockages and activate your natural healing abilities. This intensive workshop includes lunch and all materials.`
    },
    {
      id: 3,
      title: 'Arm Balance Mastery',subtitle: 'Build Strength & Confidence',date: 'October 6, 2024',time: '1:00 PM - 4:00 PM',duration: '3 hours',instructor: 'Rajesh Kumar',price: 75,image: 'https://images.unsplash.com/photo-1506629905607-d9c297d3f5f5',category: 'Technique',level: 'Intermediate to Advanced',
      spots: 5,
      maxSpots: 10,
      description: `Master the art of arm balances through proper alignment, core strengthening, and fear-releasing techniques. Perfect for students ready to take their practice to new heights.`,
      highlights: [
        'Crow, side crow, and firefly poses','Core strengthening sequences','Wrist and shoulder preparation','Fear-releasing meditation','Progressive skill building'
      ],
      whatToExpect: `Build the strength, technique, and confidence needed for challenging arm balances. Includes modifications for all levels and injury prevention strategies.`
    },
    {
      id: 4,
      title: 'Prenatal Yoga Intensive',subtitle: 'Preparing for Motherhood',date: 'October 13, 2024',time: '9:00 AM - 12:00 PM',duration: '3 hours',instructor: 'Anjali Desai',price: 90,image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',category: 'Prenatal',level: 'All Levels',
      spots: 6,
      maxSpots: 8,
      description: `A comprehensive workshop for expecting mothers covering safe yoga practices, breathing techniques for labor, and bonding with your growing baby.`,
      highlights: [
        'Safe poses for each trimester','Breathing techniques for labor','Partner massage and support','Pelvic floor strengthening','Relaxation and visualization'
      ],
      whatToExpect: `Connect with other expecting mothers while learning valuable tools for pregnancy, labor, and beyond. Partners welcome for the final hour.`
    },
    {
      id: 5,
      title: 'Meditation Retreat Day',subtitle: 'Inner Peace & Clarity',date: 'October 20, 2024',time: '8:00 AM - 6:00 PM',duration: '10 hours',instructor: 'Priya Patel & Vikram Malhotra',price: 150,image: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',category: 'Meditation',level: 'All Levels',
      spots: 12,
      maxSpots: 20,
      description: `Immerse yourself in a full day of meditation, gentle yoga, and mindfulness practices designed to deepen your inner awareness and cultivate lasting peace.`,
      highlights: [
        'Multiple meditation techniques','Walking meditation in nature','Gentle restorative yoga','Noble silence periods','Vegetarian meals included'
      ],
      whatToExpect: `Experience the profound benefits of extended meditation practice in a supportive group setting. All meals and materials included.`
    },
    {
      id: 6,
      title: 'Yoga Philosophy Study',subtitle: 'Ancient Wisdom for Modern Life',date: 'November 3, 2024',time: '6:00 PM - 9:00 PM',duration: '3 hours',instructor: 'Vikram Malhotra',price: 65,image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',category: 'Philosophy',level: 'All Levels',
      spots: 10,
      maxSpots: 16,
      description: `Explore the rich philosophical foundations of yoga through the study of ancient texts and their practical applications in contemporary life.`,
      highlights: [
        'Introduction to the Yoga Sutras','The Eight Limbs of Yoga','Sanskrit terminology','Practical life applications','Group discussion and reflection'
      ],
      whatToExpect: `Deepen your understanding of yoga beyond the physical practice and discover how ancient wisdom can guide modern living.`
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Wellness': return 'bg-green-100 text-green-700';
      case 'Energy Work': return 'bg-purple-100 text-purple-700';
      case 'Technique': return 'bg-blue-100 text-blue-700';
      case 'Prenatal': return 'bg-pink-100 text-pink-700';
      case 'Meditation': return 'bg-amber-100 text-amber-700';
      case 'Philosophy': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getAvailabilityStatus = (spots, maxSpots) => {
    const percentage = (spots / maxSpots) * 100;
    if (percentage <= 25) return { text: 'Almost Full', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (percentage <= 50) return { text: 'Limited Spots', color: 'text-amber-600', bgColor: 'bg-amber-50' };
    return { text: 'Available', color: 'text-green-600', bgColor: 'bg-green-50' };
  };

  const convertUSDToINR = (usdAmount) => {
    const exchangeRate = 83.5; // Approximate USD to INR rate
    return Math.round(usdAmount * exchangeRate);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 text-sm font-medium rounded-full mb-4">
            Special Workshops
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Deepen Your
            <span className="block text-purple-600 italic">Practice & Knowledge</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our transformative workshops designed to expand your understanding and experience of yoga beyond the regular class setting.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {workshops?.map((workshop) => {
            const availability = getAvailabilityStatus(workshop?.spots, workshop?.maxSpots);
            
            return (
              <div key={workshop?.id} className="bg-white rounded-2xl shadow-elevation hover:shadow-elevation-lg transition-all duration-300 overflow-hidden group">
                {/* Workshop Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={workshop?.image}
                    alt={workshop?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(workshop?.category)}`}>
                      {workshop?.category}
                    </span>
                  </div>
                  
                  {/* Availability Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${availability?.color} ${availability?.bgColor}`}>
                      {availability?.text}
                    </span>
                  </div>
                  
                  {/* Price */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-lg font-bold text-gray-900">₹{convertUSDToINR(workshop?.price)}</span>
                  </div>
                </div>
                <div className="p-6">
                  {/* Workshop Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                      {workshop?.title}
                    </h3>
                    <p className="text-purple-600 font-medium text-sm mb-3">{workshop?.subtitle}</p>
                    
                    {/* Date & Time */}
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Icon name="Calendar" size={14} className="mr-2" />
                        <span className="text-sm">{workshop?.date}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Icon name="Clock" size={14} className="mr-2" />
                        <span className="text-sm">{workshop?.time} ({workshop?.duration})</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Icon name="User" size={14} className="mr-2" />
                        <span className="text-sm">{workshop?.instructor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Level */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                      {workshop?.level}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {workshop?.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">What's Included:</h4>
                    <ul className="space-y-1">
                      {workshop?.highlights?.slice(0, 3)?.map((highlight, idx) => (
                        <li key={idx} className="flex items-start text-xs text-gray-600">
                          <Icon name="Check" size={12} className="mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                      {workshop?.highlights?.length > 3 && (
                        <li className="text-xs text-purple-600 font-medium">
                          +{workshop?.highlights?.length - 3} more benefits
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Availability */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Icon name="Users" size={14} className="mr-2 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {workshop?.spots} of {workshop?.maxSpots} spots
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div 
                      className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(workshop?.spots / workshop?.maxSpots) * 100}%` }}
                    ></div>
                  </div>

                  {/* Register Button */}
                  <Button
                    variant={workshop?.spots < workshop?.maxSpots ? "default" : "outline"}
                    fullWidth
                    disabled={workshop?.spots >= workshop?.maxSpots}
                    className={workshop?.spots < workshop?.maxSpots ? "bg-purple-600 hover:bg-purple-700" : ""}
                    iconName={workshop?.spots < workshop?.maxSpots ? "Calendar" : "Clock"}
                    iconPosition="left"
                    iconSize={16}
                  >
                    {workshop?.spots < workshop?.maxSpots ? "Register Now" : "Join Waitlist"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif mb-4">Can't Find What You're Looking For?</h3>
            <p className="text-purple-100 mb-6">
              We regularly host new workshops and special events. Join our newsletter to be the first to know about upcoming offerings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-purple-700"
                iconName="Mail"
                iconPosition="left"
                iconSize={20}
              >
                Subscribe to Newsletter
              </Button>
              <Button
                variant="default"
                size="lg"
                className="bg-white text-purple-700 hover:bg-gray-100"
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={20}
              >
                Request Custom Workshop
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkshopsSection;