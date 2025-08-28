import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TeacherProfiles = () => {
  const teachers = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Lead Instructor & Studio Founder',
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
      certifications: ['RYT-500', 'Meditation Teacher', 'Prenatal Yoga'],
      specialties: ['Vinyasa Flow', 'Meditation', 'Teacher Training'],
      experience: '12 years',
      philosophy: `Yoga is not about perfecting poses, but about finding peace within yourself. I believe every body is a yoga body, and my classes are designed to meet you exactly where you are in your practice.`,
      journey: `My yoga journey began during a stressful period in my corporate career. What started as a way to manage stress became a profound spiritual awakening. After completing my 200-hour training in India, I knew I wanted to share this transformative practice with others.`,
      quote: "Breathe deeply, move mindfully, live authentically.",
      languages: ['English', 'Mandarin'],
      availability: ['Monday', 'Wednesday', 'Friday']
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Senior Instructor',
      image: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',
      certifications: ['RYT-200', 'Yin Yoga Certified', 'Anatomy Specialist'],
      specialties: ['Hatha Yoga', 'Alignment', 'Therapeutic Yoga'],
      experience: '8 years',
      philosophy: `Yoga is a practice of self-discovery and healing. Through mindful movement and breath awareness, we can release physical tension and emotional blockages, creating space for our authentic selves to emerge.`,
      journey: `After a sports injury ended my athletic career, I discovered yoga as a path to healing. The practice not only restored my physical health but also taught me patience, compassion, and the art of being present.`,
      quote: "In stillness, we find our strength.",
      languages: ['English', 'Spanish'],
      availability: ['Tuesday', 'Thursday', 'Saturday']
    },
    {
      id: 3,
      name: 'Emma Thompson',
      title: 'Restorative & Prenatal Specialist',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      certifications: ['RYT-200', 'Prenatal Yoga', 'Restorative Yoga', 'Reiki Level II'],
      specialties: ['Restorative Yoga', 'Prenatal Yoga', 'Gentle Flow'],
      experience: '6 years',
      philosophy: `Yoga is about coming home to yourself. In our fast-paced world, we need practices that slow us down and help us reconnect with our inner wisdom. Every breath is an opportunity to begin again.`,
      journey: `Becoming a mother transformed my understanding of yoga. The practice supported me through pregnancy, childbirth, and the beautiful chaos of early motherhood. Now I'm passionate about sharing these tools with other women.`,quote: "Rest is not a luxury, it's a necessity.",
      languages: ['English', 'French'],
      availability: ['Monday', 'Thursday', 'Sunday']
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Power & Ashtanga Instructor',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      certifications: ['RYT-500', 'Ashtanga Authorized', 'Advanced Anatomy'],
      specialties: ['Ashtanga Yoga', 'Power Yoga', 'Advanced Poses'],
      experience: '10 years',
      philosophy: `Yoga is a discipline that builds both physical strength and mental resilience. Through consistent practice and dedication, we learn to face challenges on the mat and in life with grace and determination.`,
      journey: `I discovered Ashtanga yoga during my travels in India and was immediately drawn to its structured, meditative approach. The practice taught me discipline, focus, and the power of consistent effort over time.`,
      quote: "Practice and all is coming.",
      languages: ['English', 'Korean'],
      availability: ['Tuesday', 'Friday', 'Saturday']
    },
    {
      id: 5,
      name: 'Lisa Park',
      title: 'Yin & Meditation Teacher',
      image: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
      certifications: ['RYT-200', 'Yin Yoga', 'Mindfulness Meditation', 'Sound Healing'],
      specialties: ['Yin Yoga', 'Meditation', 'Sound Healing'],
      experience: '7 years',
      philosophy: `In our yang-dominated world, we need the balance of yin energy. Through slow, contemplative practices, we learn to be rather than do, to receive rather than achieve, and to find profound healing in stillness.`,
      journey: `After years of high-intensity fitness, I was drawn to the quiet power of Yin yoga. This practice taught me patience, acceptance, and the art of surrendering to what is. It's been my greatest teacher.`,
      quote: "In silence, we hear our truth.",
      languages: ['English'],
      availability: ['Tuesday', 'Friday', 'Sunday']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
            Meet Our Teachers
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Experienced Guides for
            <span className="block text-amber-600 italic">Your Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our certified instructors bring years of experience, deep knowledge, and genuine care to every class they teach.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12">
          {teachers?.map((teacher, index) => (
            <div 
              key={teacher?.id} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}
            >
              {/* Teacher Image */}
              <div className="w-full lg:w-1/2 max-w-md">
                <div className="relative group">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-elevation-lg">
                    <Image
                      src={teacher?.image}
                      alt={teacher?.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-elevation">
                    <Icon name="Heart" size={24} className="text-green-600" />
                  </div>
                </div>
              </div>

              {/* Teacher Info */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-3xl font-serif text-gray-900 mb-2">{teacher?.name}</h3>
                  <p className="text-lg text-amber-600 font-medium mb-4">{teacher?.title}</p>
                  
                  {/* Experience & Languages */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Icon name="Clock" size={16} className="mr-2" />
                      <span className="text-sm">{teacher?.experience} experience</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Icon name="Globe" size={16} className="mr-2" />
                      <span className="text-sm">{teacher?.languages?.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher?.certifications?.map((cert, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher?.specialties?.map((specialty, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-amber-100 text-amber-700 text-sm font-medium rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Philosophy */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Teaching Philosophy</h4>
                  <p className="text-gray-600 leading-relaxed">{teacher?.philosophy}</p>
                </div>

                {/* Quote */}
                <div className="bg-gradient-to-r from-green-50 to-amber-50 rounded-xl p-6 border-l-4 border-green-500">
                  <Icon name="Quote" size={24} className="text-green-500 mb-3" />
                  <p className="text-gray-700 italic font-medium text-lg">"{teacher?.quote}"</p>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Available Days</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher?.availability?.map((day, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                    iconName="Calendar"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Book Class with {teacher?.name?.split(' ')?.[0]}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-green-600 to-amber-500 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif mb-4">Ready to Begin Your Practice?</h3>
            <p className="text-green-100 mb-6">
              Our teachers are here to support you every step of the way. Book a class today and experience the difference personalized guidance makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-green-700"
                iconName="Users"
                iconPosition="left"
                iconSize={20}
              >
                View All Classes
              </Button>
              <Button
                variant="default"
                size="lg"
                className="bg-white text-green-700 hover:bg-gray-100"
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={20}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeacherProfiles;