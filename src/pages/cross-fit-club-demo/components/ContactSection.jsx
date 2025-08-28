import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    goals: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Visit Our Box',
      details: ['1247 Forge Street', 'CrossFit District, CF 12345'],
      action: 'Get Directions'
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      details: ['(555) 123-FORGE', 'Mon-Fri: 5AM-10PM', 'Sat-Sun: 7AM-8PM'],
      action: 'Call Now'
    },
    {
      icon: 'Mail',
      title: 'Email Us',
      details: ['info@forgecrossfit.com', 'coaching@forgecrossfit.com'],
      action: 'Send Email'
    },
    {
      icon: 'Instagram',
      title: 'Follow Us',
      details: ['@forge_crossfit', '2.5K followers', 'Daily WODs & Updates'],
      action: 'Follow'
    }
  ];

  const gymHours = [
    { day: 'Monday - Friday', hours: '5:00 AM - 10:00 PM' },
    { day: 'Saturday', hours: '7:00 AM - 8:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Holidays', hours: 'Check our social media' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you for your interest! We\'ll contact you within 24 hours to schedule your free consultation and gym tour.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      experience: '',
      goals: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            START YOUR JOURNEY
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to forge elite fitness? Get in touch for your free consultation and see why Forge CrossFit is the strongest community in town.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
              <h3 className="text-2xl font-black text-white mb-6 flex items-center">
                <Icon name="MessageSquare" size={24} className="mr-3 text-red-500" />
                Get Your Free Consultation
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    type="text"
                    name="name"
                    value={formData?.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    value={formData?.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    type="tel"
                    name="phone"
                    value={formData?.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    required
                  />
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Fitness Experience
                    </label>
                    <select
                      name="experience"
                      value={formData?.experience}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
                      required
                    >
                      <option value="">Select experience level</option>
                      <option value="beginner">Complete Beginner</option>
                      <option value="some">Some Gym Experience</option>
                      <option value="crossfit-beginner">New to CrossFit</option>
                      <option value="crossfit-experienced">CrossFit Experienced</option>
                      <option value="competitive">Competitive Athlete</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">
                    Primary Goals
                  </label>
                  <select
                    name="goals"
                    value={formData?.goals}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
                    required
                  >
                    <option value="">What do you want to achieve?</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="strength">Build Strength</option>
                    <option value="conditioning">Improve Conditioning</option>
                    <option value="competition">Competition Prep</option>
                    <option value="general">General Fitness</option>
                    <option value="community">Join a Community</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData?.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your fitness journey, any injuries, or specific questions..."
                    rows={4}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none resize-none"
                  />
                </div>
                
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  className="bg-red-600 hover:bg-red-700"
                  iconName="Send"
                  iconPosition="right"
                >
                  {isSubmitting ? 'Sending...' : 'Get My Free Consultation'}
                </Button>
                
                <p className="text-gray-500 text-sm text-center">
                  We'll contact you within 24 hours to schedule your free gym tour and consultation.
                </p>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid gap-6">
              {contactInfo?.map((info, index) => (
                <div key={index} className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-red-500/50 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={info?.icon} size={20} className="text-red-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold mb-2">{info?.title}</h4>
                      {info?.details?.map((detail, idx) => (
                        <p key={idx} className="text-gray-400 text-sm">{detail}</p>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                    >
                      {info?.action}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Gym Hours */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h4 className="text-white font-bold mb-4 flex items-center">
                <Icon name="Clock" size={20} className="mr-3 text-red-500" />
                Gym Hours
              </h4>
              <div className="space-y-3">
                {gymHours?.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-b-0">
                    <span className="text-gray-300">{schedule?.day}</span>
                    <span className="text-white font-medium">{schedule?.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
              <div className="p-6 border-b border-gray-800">
                <h4 className="text-white font-bold flex items-center">
                  <Icon name="MapPin" size={20} className="mr-3 text-red-500" />
                  Find Our Box
                </h4>
              </div>
              <div className="h-64">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Forge CrossFit Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed"
                  className="border-0"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-red-600/10 border border-red-500/30 rounded-xl p-6">
              <h4 className="text-white font-bold mb-4 text-center">Why Choose Forge CrossFit?</h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-black text-red-500">500+</div>
                  <div className="text-gray-300 text-sm">Members Strong</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-red-500">8</div>
                  <div className="text-gray-300 text-sm">Expert Coaches</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-red-500">5</div>
                  <div className="text-gray-300 text-sm">Years Serving</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-red-500">24/7</div>
                  <div className="text-gray-300 text-sm">Member Support</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-black text-white mb-4">
              READY TO FORGE YOUR FUTURE?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Don't wait another day to start your transformation. Join the strongest community in fitness and discover what you're truly capable of.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="default" 
                size="lg"
                className="bg-red-600 hover:bg-red-700"
                iconName="Calendar"
                iconPosition="left"
              >
                Schedule Free Tour
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black"
                iconName="Phone"
                iconPosition="left"
              >
                Call (555) 123-FORGE
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;