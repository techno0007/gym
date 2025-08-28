import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { convertAndFormatToINRSymbol, getRandomIndianName } from '../../../utils/currencyUtils';

const RetreatSection = () => {
  const retreats = [
    {
      id: 1,
      title: 'Bali Spiritual Awakening',
      subtitle: '7-Day Transformational Journey',
      location: 'Ubud, Bali, Indonesia',
      dates: 'March 15-22, 2025',
      duration: '7 days / 6 nights',
      price: 2850,
      earlyBird: 2550,
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
      gallery: [
        'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
      ],
      instructor: 'Sarah Chen & Local Balinese Teacher',
      level: 'All Levels Welcome',
      groupSize: '12-16 participants',
      spotsLeft: 4,
      description: `Immerse yourself in the spiritual heart of Bali with daily yoga practice, meditation, temple visits, and cultural experiences. This retreat combines traditional Balinese healing practices with modern yoga techniques.`,
      highlights: [
        'Daily sunrise yoga sessions',
        'Traditional Balinese healing ceremony',
        'Meditation in sacred temples',
        'Organic farm-to-table meals',
        'Spa treatments and massage',
        'Cultural excursions and workshops',
        'Private accommodation with garden views',
        'Airport transfers included'
      ],
      itinerary: [
        { day: 'Day 1', activity: 'Arrival & Welcome Ceremony' },
        { day: 'Day 2', activity: 'Temple Visit & Meditation' },
        { day: 'Day 3', activity: 'Yoga & Balinese Cooking Class' },
        { day: 'Day 4', activity: 'Healing Ceremony & Spa Day' },
        { day: 'Day 5', activity: 'Sunrise Yoga & Cultural Tour' },
        { day: 'Day 6', activity: 'Integration & Celebration' },
        { day: 'Day 7', activity: 'Departure & Blessings' }
      ],
      included: [
        '6 nights accommodation',
        'All meals (vegetarian/vegan)',
        'Daily yoga & meditation',
        'Cultural excursions',
        'Spa treatments',
        'Airport transfers',
        'Retreat materials'
      ],
      notIncluded: [
        'International flights',
        'Travel insurance',
        'Personal expenses',
        'Additional spa treatments'
      ]
    },
    {
      id: 2,
      title: 'Costa Rica Jungle Retreat',
      subtitle: '5-Day Nature Immersion',
      location: 'Manuel Antonio, Costa Rica',
      dates: 'June 8-13, 2025',
      duration: '5 days / 4 nights',
      price: 1950,
      earlyBird: 1750,
      image: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',
      gallery: [
        'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
        'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2'
      ],
      instructor: 'Michael Rodriguez & Emma Thompson',
      level: 'Beginner to Intermediate',
      groupSize: '10-14 participants',
      spotsLeft: 7,
      description: `Connect with nature's healing power in the lush rainforests of Costa Rica. This eco-retreat focuses on grounding practices, wildlife observation, and sustainable living principles.`,
      highlights: [
        'Beachfront yoga pavilion','Rainforest meditation walks','Wildlife observation tours','Sustainable living workshops','Fresh tropical cuisine','Waterfall excursions','Eco-lodge accommodation','Carbon-neutral retreat'
      ],
      itinerary: [
        { day: 'Day 1', activity: 'Arrival & Beach Yoga' },
        { day: 'Day 2', activity: 'Rainforest Trek & Meditation' },
        { day: 'Day 3', activity: 'Wildlife Tour & Yoga Flow' },
        { day: 'Day 4', activity: 'Waterfall Hike & Restorative' },
        { day: 'Day 5', activity: 'Sunrise Practice & Departure' }
      ],
      included: [
        '4 nights eco-lodge stay','All organic meals','Daily yoga sessions','Nature excursions','Transportation','Retreat materials','Welcome gift'
      ],
      notIncluded: [
        'International flights','Travel insurance','Alcoholic beverages','Personal expenses'
      ]
    },
    {
      id: 3,
      title: 'Himalayan Meditation Retreat',subtitle: '10-Day Silent Retreat',location: 'Rishikesh, India',dates: 'October 5-15, 2025',duration: '10 days / 9 nights',price: 1850,earlyBird: 1650,image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      gallery: [
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg','https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg','https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg'
      ],
      instructor: 'Sarah Chen & Himalayan Master',level: 'Intermediate to Advanced',groupSize: '8-12 participants',
      spotsLeft: 2,
      description: `Experience the profound depths of meditation in the sacred Himalayas. This intensive retreat includes periods of noble silence, traditional teachings, and daily practice by the holy Ganges River.`,
      highlights: [
        'Noble silence periods','Ganges River ceremonies','Traditional ashram living','Ancient meditation techniques','Vedic philosophy classes','Sacred site visits','Ayurvedic meals','Spiritual guidance'
      ],
      itinerary: [
        { day: 'Day 1-2', activity: 'Arrival & Orientation' },
        { day: 'Day 3-5', activity: 'Deep Meditation Practice' },
        { day: 'Day 6-7', activity: 'Noble Silence Period' },
        { day: 'Day 8-9', activity: 'Integration & Teaching' },
        { day: 'Day 10', activity: 'Closing Ceremony' }
      ],
      included: [
        '9 nights ashram accommodation','Vegetarian meals','Daily meditation sessions','Philosophy classes','Sacred site visits','Retreat materials','Certificate of completion'
      ],
      notIncluded: [
        'International flights','Visa fees','Travel insurance','Personal expenses'
      ]
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    })?.format(convertUSDToINR(price));
  };

  const convertUSDToINR = (usdAmount) => {
    const exchangeRate = 83.5; // Approximate USD to INR rate
    return Math.round(usdAmount * exchangeRate);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
            Yoga Retreats
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Transformational
            <span className="block text-amber-600 italic">Journey Awaits</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Escape the ordinary and immerse yourself in life-changing yoga retreats in some of the world's most beautiful and sacred destinations.
          </p>
        </div>

        <div className="space-y-16">
          {retreats?.map((retreat, index) => (
            <div 
              key={retreat?.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-start`}
            >
              {/* Retreat Images */}
              <div className="w-full lg:w-1/2">
                <div className="relative">
                  {/* Main Image */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevation-lg mb-4">
                    <Image
                      src={retreat?.image}
                      alt={retreat?.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    
                    {/* Spots Left Badge */}
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Only {retreat?.spotsLeft} spots left!
                    </div>
                    
                    {/* Price Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                      <div className="text-sm text-gray-600 line-through">{formatPrice(retreat?.price)}</div>
                      <div className="text-lg font-bold text-amber-600">{formatPrice(retreat?.earlyBird)}</div>
                      <div className="text-xs text-gray-500">Early Bird Special</div>
                    </div>
                  </div>

                  {/* Gallery Thumbnails */}
                  <div className="grid grid-cols-3 gap-2">
                    {retreat?.gallery?.map((img, idx) => (
                      <div key={idx} className="aspect-square rounded-lg overflow-hidden">
                        <Image
                          src={img}
                          alt={`${retreat?.title} gallery ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Retreat Details */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-3xl font-serif text-gray-900 mb-2">{retreat?.title}</h3>
                  <p className="text-lg text-amber-600 font-medium mb-4">{retreat?.subtitle}</p>
                  
                  {/* Key Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Icon name="MapPin" size={16} className="mr-2 text-amber-500" />
                      <span className="text-sm">{retreat?.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Icon name="Calendar" size={16} className="mr-2 text-amber-500" />
                      <span className="text-sm">{retreat?.dates}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Icon name="Clock" size={16} className="mr-2 text-amber-500" />
                      <span className="text-sm">{retreat?.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Icon name="Users" size={16} className="mr-2 text-amber-500" />
                      <span className="text-sm">{retreat?.groupSize}</span>
                    </div>
                  </div>

                  {/* Instructor & Level */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center">
                      <Icon name="User" size={16} className="mr-2 text-gray-400" />
                      <span className="text-sm text-gray-600">{retreat?.instructor}</span>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                      {retreat?.level}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{retreat?.description}</p>

                {/* Highlights */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Retreat Highlights</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {retreat?.highlights?.slice(0, 6)?.map((highlight, idx) => (
                      <div key={idx} className="flex items-start">
                        <Icon name="Check" size={16} className="mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{highlight}</span>
                      </div>
                    ))}
                  </div>
                  {retreat?.highlights?.length > 6 && (
                    <p className="text-sm text-amber-600 font-medium mt-2">
                      +{retreat?.highlights?.length - 6} more amazing experiences included
                    </p>
                  )}
                </div>

                {/* Quick Itinerary */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Daily Overview</h4>
                  <div className="space-y-2">
                    {retreat?.itinerary?.slice(0, 4)?.map((item, idx) => (
                      <div key={idx} className="flex items-center">
                        <span className="w-16 text-xs font-medium text-amber-600 flex-shrink-0">{item?.day}</span>
                        <span className="text-sm text-gray-600">{item?.activity}</span>
                      </div>
                    ))}
                    {retreat?.itinerary?.length > 4 && (
                      <p className="text-sm text-gray-500 italic">...and more transformational experiences</p>
                    )}
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{formatPrice(retreat?.earlyBird)}</div>
                      <div className="text-sm text-gray-600">
                        <span className="line-through">{formatPrice(retreat?.price)}</span>
                        <span className="ml-2 text-green-600 font-medium">Save ₹{convertUSDToINR(retreat?.price - retreat?.earlyBird)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-red-600 font-medium">Only {retreat?.spotsLeft} spots left</div>
                      <div className="text-xs text-gray-500">Early bird ends soon</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="default"
                      className="bg-amber-600 hover:bg-amber-700 flex-1"
                      iconName="Calendar"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Reserve Your Spot
                    </Button>
                    <Button
                      variant="outline"
                      className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                      iconName="Info"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Full Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-amber-600 to-orange-500 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif mb-4">Ready for Your Transformation?</h3>
            <p className="text-amber-100 mb-6">
              These life-changing retreats fill up quickly. Don't miss your chance to embark on a journey of self-discovery and healing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-amber-700"
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={20}
              >
                Ask Questions
              </Button>
              <Button
                variant="default"
                size="lg"
                className="bg-white text-amber-700 hover:bg-gray-100"
                iconName="Gift"
                iconPosition="left"
                iconSize={20}
              >
                Gift a Retreat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RetreatSection;