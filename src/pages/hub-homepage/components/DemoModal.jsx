import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DemoModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  console.log('DemoModal rendered with isOpen:', isOpen);

  const demoOptions = [
    {
      id: 'cross-fit-club-demo',
      name: 'CrossFit Club',
      description: 'High-energy community-focused training facility',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80',
      icon: 'Zap',
      color: 'red',
      features: ['WOD Tracking', 'Community Features', 'Progress Analytics', 'Mobile App']
    },
    {
      id: 'modern-gym-demo',
      name: 'Modern Gym',
      description: 'Contemporary fitness center with premium positioning',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80',
      icon: 'Dumbbell',
      color: 'blue',
      features: ['Class Scheduling', 'Member Portal', 'Equipment Tracking', 'Personal Training']
    },
    {
      id: 'yoga-studio-demo',
      name: 'Yoga Studio',
      description: 'Mindful wellness space with serene design',
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?w=800&h=600&fit=crop&q=80',
      icon: 'Heart',
      color: 'green',
      features: ['Class Booking', 'Workshop Management', 'Retreat Planning', 'Wellness Blog']
    },
    {
      id: 'personal-trainer-demo',
      name: 'Personal Trainer',
      description: 'Individual expertise and personalized service',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop&q=80',
      icon: 'User',
      color: 'purple',
      features: ['Client Management', 'Workout Plans', 'Progress Tracking', 'Video Sessions']
    },
    {
      id: 'premium-gym-demo',
      name: 'Premium Gym',
      description: 'Luxury fitness experience with exclusive positioning',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?w=800&h=600&fit=crop&q=80',
      icon: 'Crown',
      color: 'amber',
      features: ['VIP Services', 'Concierge Support', 'Exclusive Events', 'Luxury Amenities']
    }
  ];

  const handleDemoClick = (demoId) => {
    navigate(`/${demoId}`);
    onClose();
  };

  if (!isOpen) {
    console.log('Modal not open, returning null');
    return null;
  }

  console.log('Modal is open, rendering...');

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" style={{ zIndex: 9999 }}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        style={{ zIndex: 9998 }}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden" style={{ zIndex: 9999 }}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Explore Our Demo Collection</h2>
            <p className="text-gray-600 mt-2">Choose from our specialized fitness website demos</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Demo Grid */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {demoOptions.map((demo) => (
              <div
                key={demo.id}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => handleDemoClick(demo.id)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={demo.image}
                    alt={demo.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-4 left-4 w-12 h-12 bg-${demo.color}-500 rounded-lg flex items-center justify-center shadow-lg`}>
                    <Icon name={demo.icon} size={24} color="white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{demo.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{demo.description}</p>
                  
                  {/* Features */}
                  <div className="space-y-2">
                    {demo.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-500">
                        <Icon name="Check" size={14} className="text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">View Demo</span>
                      <Icon name="ArrowRight" size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              All demos showcase real-world fitness business solutions
            </p>
            <button
              onClick={onClose}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoModal;
