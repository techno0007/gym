import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FacilitiesShowcase = () => {
  const [selectedFacility, setSelectedFacility] = useState('cardio');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const facilities = [
    {
      id: 'cardio',
      name: 'Cardio Zone',
      description: 'State-of-the-art cardiovascular equipment with entertainment systems',
      icon: 'Heart',
      features: [
        'Latest treadmills with virtual running trails',
        'Elliptical machines with heart rate monitoring',
        'Stationary bikes with interactive programs',
        'Rowing machines for full-body cardio',
        'Individual entertainment screens',
        'Climate-controlled environment'
      ],
      images: [
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      ],
      stats: {
        equipment: '50+',
        capacity: '80 people',
        hours: '24/7'
      }
    },
    {
      id: 'strength',
      name: 'Strength Training',
      description: 'Professional-grade weight training equipment and free weights',
      icon: 'Dumbbell',
      features: [
        'Olympic weightlifting platforms',
        'Complete dumbbell sets up to 150lbs',
        'Cable machines and functional trainers',
        'Smith machines and power racks',
        'Specialized powerlifting equipment',
        'Rubber flooring for safety'
      ],
      images: [
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.pixabay.com/photo/2016/11/19/12/43/barbell-1839086_1280.jpg'
      ],
      stats: {
        equipment: '100+',
        capacity: '60 people',
        hours: '5AM-11PM'
      }
    },
    {
      id: 'functional',
      name: 'Functional Training',
      description: 'Open space for functional movements and group training',
      icon: 'Zap',
      features: [
        'Turf area for sled pushes and sprints',
        'TRX suspension training systems',
        'Battle ropes and kettlebells',
        'Agility ladders and cones',
        'Medicine balls and slam balls',
        'Plyometric boxes and platforms'
      ],
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      ],
      stats: {
        equipment: '30+',
        capacity: '40 people',
        hours: '6AM-10PM'
      }
    },
    {
      id: 'recovery',
      name: 'Recovery Suite',
      description: 'Dedicated space for recovery, stretching, and wellness',
      icon: 'Flower',
      features: [
        'Infrared sauna for muscle recovery',
        'Steam room with aromatherapy',
        'Massage therapy rooms',
        'Stretching and mobility area',
        'Foam rolling stations',
        'Quiet meditation space'
      ],
      images: [
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      ],
      stats: {
        equipment: '15+',
        capacity: '25 people',
        hours: '7AM-9PM'
      }
    },
    {
      id: 'locker',
      name: 'Locker Rooms',
      description: 'Premium locker rooms with modern amenities',
      icon: 'Key',
      features: [
        'Spacious individual lockers',
        'Private shower stalls',
        'Vanity areas with mirrors',
        'Hair dryers and amenities',
        'Towel service available',
        'Family changing rooms'
      ],
      images: [
        'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/6975474/pexels-photo-6975474.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      stats: {
        equipment: '200+',
        capacity: '100 people',
        hours: '24/7'
      }
    },
    {
      id: 'studio',
      name: 'Group Fitness Studios',
      description: 'Dedicated studios for group classes and personal training',
      icon: 'Users',
      features: [
        'Mirrored walls and professional lighting',
        'High-quality sound systems',
        'Climate control for comfort',
        'Yoga props and equipment storage',
        'Sprung floors for joint protection',
        'Live streaming capabilities'
      ],
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      ],
      stats: {
        equipment: '3 Studios',
        capacity: '30 per studio',
        hours: '5AM-10PM'
      }
    }
  ];

  const currentFacility = facilities?.find(f => f?.id === selectedFacility);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === currentFacility?.images?.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? currentFacility?.images?.length - 1 : prev - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <section id="facilities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            World-Class
            <span className="text-orange-600"> Facilities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our premium facilities designed with the latest equipment and technology to support your fitness journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Facility Navigation */}
          <div className="lg:col-span-1">
            <div className="space-y-3">
              {facilities?.map((facility) => (
                <button
                  key={facility?.id}
                  onClick={() => {
                    setSelectedFacility(facility?.id);
                    setCurrentImageIndex(0);
                  }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                    selectedFacility === facility?.id
                      ? 'bg-orange-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      selectedFacility === facility?.id
                        ? 'bg-white/20' :'bg-orange-100'
                    }`}>
                      <Icon 
                        name={facility?.icon} 
                        size={24} 
                        className={selectedFacility === facility?.id ? 'text-white' : 'text-orange-600'} 
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{facility?.name}</h3>
                      <p className={`text-sm ${
                        selectedFacility === facility?.id ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        {facility?.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Virtual Tour CTA */}
            <div className="mt-8 p-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl text-white">
              <h3 className="text-xl font-bold mb-2">Take a Virtual Tour</h3>
              <p className="text-blue-100 mb-4 text-sm">
                Experience our facilities in 360° before your visit
              </p>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
                iconName="Eye"
                iconPosition="left"
              >
                Start Virtual Tour
              </Button>
            </div>
          </div>

          {/* Facility Details */}
          <div className="lg:col-span-2">
            {currentFacility && (
              <div className="bg-gray-50 rounded-2xl overflow-hidden">
                {/* Image Gallery */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={currentFacility?.images?.[currentImageIndex]}
                    alt={`${currentFacility?.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Icon name="ChevronLeft" size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Icon name="ChevronRight" size={24} />
                  </button>

                  {/* Image Indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {currentFacility?.images?.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          index === currentImageIndex
                            ? 'bg-white' :'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Stats Overlay */}
                  <div className="absolute top-4 right-4 bg-black/70 rounded-lg p-3 text-white">
                    <div className="text-xs space-y-1">
                      <div>Equipment: {currentFacility?.stats?.equipment}</div>
                      <div>Capacity: {currentFacility?.stats?.capacity}</div>
                      <div>Hours: {currentFacility?.stats?.hours}</div>
                    </div>
                  </div>
                </div>

                {/* Facility Info */}
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Icon name={currentFacility?.icon} size={32} className="text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{currentFacility?.name}</h3>
                      <p className="text-gray-600">{currentFacility?.description}</p>
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {currentFacility?.features?.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Icon name="Check" size={16} className="text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="text-center p-4 bg-white rounded-xl">
                      <div className="text-2xl font-bold text-orange-600 mb-1">
                        {currentFacility?.stats?.equipment}
                      </div>
                      <div className="text-sm text-gray-600">Equipment</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-xl">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {currentFacility?.stats?.capacity}
                      </div>
                      <div className="text-sm text-gray-600">Capacity</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-xl">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {currentFacility?.stats?.hours}
                      </div>
                      <div className="text-sm text-gray-600">Access</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      iconName="Calendar"
                      iconPosition="left"
                    >
                      Book Tour
                    </Button>
                    <Button
                      variant="default"
                      className="flex-1 bg-orange-600 hover:bg-orange-700"
                      iconName="ArrowRight"
                      iconPosition="right"
                    >
                      Start Membership
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesShowcase;