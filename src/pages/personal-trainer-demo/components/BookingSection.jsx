import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const BookingSection = () => {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goals: '',
    experience: '',
    message: ''
  });

  const services = [
    { value: 'consultation', label: 'Free Consultation (30 min)', description: 'Initial assessment and goal setting' },
    { value: 'personal', label: 'Personal Training Session', description: '1-on-1 training session' },
    { value: 'group', label: 'Small Group Training', description: '2-4 people group session' },
    { value: 'nutrition', label: 'Nutrition Consultation', description: 'Meal planning and nutrition guidance' },
    { value: 'virtual', label: 'Virtual Training Session', description: 'Online personal training' }
  ];

  const timeSlots = [
    { value: '6:00', label: '6:00 AM' },
    { value: '7:00', label: '7:00 AM' },
    { value: '8:00', label: '8:00 AM' },
    { value: '9:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '17:00', label: '5:00 PM' },
    { value: '18:00', label: '6:00 PM' },
    { value: '19:00', label: '7:00 PM' },
    { value: '20:00', label: '8:00 PM' }
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner (0-6 months)' },
    { value: 'intermediate', label: 'Intermediate (6 months - 2 years)' },
    { value: 'advanced', label: 'Advanced (2+ years)' },
    { value: 'athlete', label: 'Competitive Athlete' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    // Handle form submission
    console.log('Booking submitted:', {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      ...formData
    });
    alert('Booking request submitted! I will contact you within 24 hours to confirm your appointment.');
  };

  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date?.setDate(date?.getDate() + i + 1);
    return {
      value: date?.toISOString()?.split('T')?.[0],
      label: date?.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      })
    };
  });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Calendar" size={16} />
            <span>Book Your Session</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Start Your Transformation Today
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Schedule your free consultation or book a training session. Let's discuss your goals and create a personalized plan for success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Booking Form */}
          <div className="bg-slate-50 rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Book Your Session</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <Select
                label="Select Service"
                placeholder="Choose a service"
                options={services}
                value={selectedService}
                onChange={setSelectedService}
                required
              />

              {/* Date and Time */}
              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="Preferred Date"
                  placeholder="Select date"
                  options={availableDates}
                  value={selectedDate}
                  onChange={setSelectedDate}
                  required
                />
                <Select
                  label="Preferred Time"
                  placeholder="Select time"
                  options={timeSlots}
                  value={selectedTime}
                  onChange={setSelectedTime}
                  required
                />
              </div>

              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData?.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData?.phone}
                onChange={handleInputChange}
                required
              />

              {/* Fitness Information */}
              <Input
                label="Primary Fitness Goals"
                type="text"
                name="goals"
                placeholder="e.g., Weight loss, muscle building, general fitness"
                value={formData?.goals}
                onChange={handleInputChange}
                required
              />

              <Select
                label="Experience Level"
                placeholder="Select your fitness experience"
                options={experienceLevels}
                value={formData?.experience}
                onChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}
                required
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Additional Message (Optional)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about any injuries, concerns, or specific requirements..."
                  value={formData?.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                fullWidth
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
                iconName="Send"
                iconPosition="right"
              >
                Submit Booking Request
              </Button>

              <p className="text-sm text-slate-600 text-center">
                I'll contact you within 24 hours to confirm your appointment and answer any questions.
              </p>
            </form>
          </div>

          {/* Contact Information & FAQ */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-gradient-to-br from-slate-900 to-emerald-900 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Phone" size={24} color="#10b981" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-slate-300">(555) 123-4567</p>
                    <p className="text-slate-400 text-sm">Available 6 AM - 8 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Mail" size={24} color="#10b981" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-slate-300">alex@personaltrainer.com</p>
                    <p className="text-slate-400 text-sm">Response within 4 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="MapPin" size={24} color="#10b981" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Location</h4>
                    <p className="text-slate-300">Elite Fitness Center</p>
                    <p className="text-slate-400 text-sm">123 Fitness Ave, City, ST 12345</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Clock" size={24} color="#10b981" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Hours</h4>
                    <p className="text-slate-300">Mon-Fri: 6 AM - 8 PM</p>
                    <p className="text-slate-300">Sat-Sun: 7 AM - 6 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">What should I bring to my first session?</h4>
                  <p className="text-slate-600 text-sm">Comfortable workout clothes, athletic shoes, a water bottle, and a towel. I'll provide all necessary equipment.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">How long are training sessions?</h4>
                  <p className="text-slate-600 text-sm">Standard sessions are 60 minutes. The free consultation is 30 minutes to discuss your goals and assess your fitness level.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Do you offer package deals?</h4>
                  <p className="text-slate-600 text-sm">Yes! I offer discounted packages for 4, 8, and 12 session bundles. We'll discuss options during your consultation.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">What's your cancellation policy?</h4>
                  <p className="text-slate-600 text-sm">Please provide 24-hour notice for cancellations. Same-day cancellations may be charged at full rate.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;