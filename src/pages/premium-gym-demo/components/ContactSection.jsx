import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    membershipInterest: '',
    preferredContact: '',
    message: '',
    privacyConsent: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const membershipOptions = [
    { value: 'gold', label: 'Gold Elite - $2,500/month' },
    { value: 'platinum', label: 'Platinum Reserve - $4,200/month' },
    { value: 'diamond', label: 'Diamond Legacy - $7,500/month' },
    { value: 'consultation', label: 'Schedule Consultation First' }
  ];

  const contactPreferences = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'text', label: 'Text Message' },
    { value: 'in-person', label: 'In-Person Meeting' }
  ];

  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Private Location',
      details: ['1 Executive Plaza, Penthouse Level', 'Manhattan, NY 10001'],
      note: 'By appointment only'
    },
    {
      icon: 'Phone',
      title: 'Membership Concierge',
      details: ['+1 (212) 555-ELITE', '+1 (212) 555-3548'],
      note: 'Available 24/7 for members'
    },
    {
      icon: 'Mail',
      title: 'Executive Inquiries',
      details: ['membership@premiumelite.com', 'concierge@premiumelite.com'],
      note: 'Response within 2 hours'
    },
    {
      icon: 'Clock',
      title: 'Access Hours',
      details: ['Members: 24/7 Access', 'Tours: By Appointment'],
      note: 'Private entry available'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.membershipInterest) newErrors.membershipInterest = 'Please select membership interest';
    if (!formData?.preferredContact) newErrors.preferredContact = 'Please select contact preference';
    if (!formData?.privacyConsent) newErrors.privacyConsent = 'Privacy consent is required';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you for your interest! Our membership director will contact you within 24 hours to schedule your private consultation.');
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      position: '',
      membershipInterest: '',
      preferredContact: '',
      message: '',
      privacyConsent: false
    });
    
    setIsSubmitting(false);
  };

  return (
    <section id="apply" className="py-24 bg-gray-900">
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
            Apply for
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500"> Membership</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Begin your journey to exclusive fitness excellence. Our membership director will personally guide you through the application process.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 
                className="text-3xl font-bold text-white mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Get in Touch
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Experience the pinnacle of luxury fitness. Our exclusive facility offers unparalleled amenities, personalized service, and a community of distinguished professionals.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo?.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-6 bg-gray-800 rounded-2xl"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={info?.icon} size={24} className="text-gray-900" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">{info?.title}</h4>
                    {info?.details?.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-300 mb-1">{detail}</p>
                    ))}
                    <p className="text-amber-400 text-sm font-medium mt-2">{info?.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="h-64 rounded-2xl overflow-hidden"
            >
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Premium Elite Gym Location"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=40.7589,-73.9851&z=15&output=embed"
                className="filter grayscale hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          </motion.div>

          {/* Application Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-2xl"
          >
            <h3 
              className="text-3xl font-bold text-gray-900 mb-8"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Membership Application
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  type="text"
                  name="firstName"
                  value={formData?.firstName}
                  onChange={handleInputChange}
                  error={errors?.firstName}
                  required
                  placeholder="Enter first name"
                />
                <Input
                  label="Last Name"
                  type="text"
                  name="lastName"
                  value={formData?.lastName}
                  onChange={handleInputChange}
                  error={errors?.lastName}
                  required
                  placeholder="Enter last name"
                />
              </div>

              {/* Contact Fields */}
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
                placeholder="your.email@company.com"
              />

              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData?.phone}
                onChange={handleInputChange}
                error={errors?.phone}
                required
                placeholder="+1 (555) 123-4567"
              />

              {/* Professional Fields */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Company"
                  type="text"
                  name="company"
                  value={formData?.company}
                  onChange={handleInputChange}
                  placeholder="Company name"
                />
                <Input
                  label="Position"
                  type="text"
                  name="position"
                  value={formData?.position}
                  onChange={handleInputChange}
                  placeholder="Your title"
                />
              </div>

              {/* Membership Interest */}
              <Select
                label="Membership Interest"
                options={membershipOptions}
                value={formData?.membershipInterest}
                onChange={(value) => handleSelectChange('membershipInterest', value)}
                error={errors?.membershipInterest}
                required
                placeholder="Select membership tier"
              />

              {/* Contact Preference */}
              <Select
                label="Preferred Contact Method"
                options={contactPreferences}
                value={formData?.preferredContact}
                onChange={(value) => handleSelectChange('preferredContact', value)}
                error={errors?.preferredContact}
                required
                placeholder="How should we contact you?"
              />

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Additional Information
                </label>
                <textarea
                  name="message"
                  value={formData?.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  placeholder="Tell us about your fitness goals and any specific requirements..."
                />
              </div>

              {/* Privacy Consent */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  checked={formData?.privacyConsent}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 text-amber-500 border-gray-300 rounded focus:ring-amber-500"
                />
                <div className="text-sm">
                  <label className="text-gray-700">
                    I consent to the collection and processing of my personal information for membership evaluation purposes. I understand that all information will be kept strictly confidential.
                  </label>
                  {errors?.privacyConsent && (
                    <p className="text-red-500 text-xs mt-1">{errors?.privacyConsent}</p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="default"
                size="lg"
                fullWidth
                loading={isSubmitting}
                className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-gray-900 font-semibold py-4"
              >
                {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                Applications are reviewed within 24 hours. You will receive a personal call from our membership director to schedule your private facility tour.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;