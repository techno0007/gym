import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { convertAndFormatToINRSymbol } from '../../../utils/currencyUtils';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    businessName: '',
    message: '',
    budget: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const businessTypeOptions = [
    { value: 'modern-gym', label: 'Modern Gym' },
    { value: 'yoga-studio', label: 'Yoga Studio' },
    { value: 'crossfit-club', label: 'CrossFit Club' },
    { value: 'personal-trainer', label: 'Personal Trainer' },
    { value: 'premium-gym', label: 'Premium Gym' },
    { value: 'womens-fitness', label: "Women\'s Fitness" },
    { value: 'boxing-club', label: 'Boxing Club' },
    { value: 'kids-fitness', label: 'Kids Fitness' },
    { value: 'budget-gym', label: 'Budget Gym' },
    { value: 'dance-studio', label: 'Dance Studio' },
    { value: 'other', label: 'Other' }
  ];

  const budgetOptions = [
    { value: '5k-10k', label: `₹${convertUSDToINR(5000)} - ₹${convertUSDToINR(10000)}` },
    { value: '10k-25k', label: `₹${convertUSDToINR(10000)} - ₹${convertUSDToINR(25000)}` },
    { value: '25k-50k', label: `₹${convertUSDToINR(25000)} - ₹${convertUSDToINR(50000)}` },
    { value: '50k+', label: `₹${convertUSDToINR(50000)}+` },
    { value: 'discuss', label: 'Let\'s Discuss' }
  ];

  const timelineOptions = [
    { value: 'asap', label: 'ASAP' },
    { value: '1-month', label: 'Within 1 Month' },
    { value: '2-3-months', label: '2-3 Months' },
    { value: '3-6-months', label: '3-6 Months' },
    { value: 'planning', label: 'Just Planning' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessType: '',
        businessName: '',
        message: '',
        budget: '',
        timeline: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: "Phone",
      title: "Call Us",
      description: "Speak directly with our fitness industry specialists",
      value: "+1 (555) 123-4567",
      action: "Call Now",
      color: "primary"
    },
    {
      icon: "Mail",
      title: "Email Us",
      description: "Get detailed information about our services",
      value: "hello@ddktech.com",
      action: "Send Email",
      color: "secondary"
    },
    {
      icon: "MessageCircle",
      title: "Live Chat",
      description: "Chat with our team for instant answers",
      value: "Available 9 AM - 6 PM EST",
      action: "Start Chat",
      color: "success"
    },
    {
      icon: "Calendar",
      title: "Schedule Call",
      description: "Book a free 30-minute strategy session",
      value: "Free Consultation",
      action: "Book Now",
      color: "conversion"
    }
  ];

  const convertUSDToINR = (usdAmount) => {
    const exchangeRate = 83.5; // Approximate USD to INR rate
    return Math.round(usdAmount * exchangeRate);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Rocket" size={16} />
            <span>Start Your Transformation</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Fitness Business?
          </h2>
          <p className="text-xl text-gray-600">
            Let's discuss how DDK TECH can create a powerful digital presence that drives real business growth for your fitness business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Your Free Consultation</h3>
              <p className="text-gray-600">
                Fill out the form below and we'll get back to you within 24 hours with a customized strategy for your fitness business.
              </p>
            </div>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                  <div>
                    <h4 className="font-semibold text-success">Thank you for your interest!</h4>
                    <p className="text-sm text-success/80">We'll contact you within 24 hours to discuss your project.</p>
                  </div>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="AlertCircle" size={20} color="var(--color-error)" />
                  <div>
                    <h4 className="font-semibold text-error">Something went wrong</h4>
                    <p className="text-sm text-error/80">Please try again or contact us directly.</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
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

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData?.phone}
                  onChange={handleInputChange}
                  placeholder="(555) 123-4567"
                />
                <Input
                  label="Business Name"
                  type="text"
                  name="businessName"
                  value={formData?.businessName}
                  onChange={handleInputChange}
                  placeholder="Your fitness business name"
                />
              </div>

              <Select
                label="Business Type"
                options={businessTypeOptions}
                value={formData?.businessType}
                onChange={(value) => handleSelectChange('businessType', value)}
                placeholder="Select your business type"
                required
              />

              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Project Budget"
                  options={budgetOptions}
                  value={formData?.budget}
                  onChange={(value) => handleSelectChange('budget', value)}
                  placeholder="Select budget range"
                />
                <Select
                  label="Timeline"
                  options={timelineOptions}
                  value={formData?.timeline}
                  onChange={(value) => handleSelectChange('timeline', value)}
                  placeholder="When do you want to start?"
                />
              </div>

              <Input
                label="Project Details"
                type="text"
                name="message"
                value={formData?.message}
                onChange={handleInputChange}
                placeholder="Tell us about your project goals, current challenges, and what you'd like to achieve..."
                description="The more details you provide, the better we can help you"
              />

              <Button
                type="submit"
                variant="default"
                size="lg"
                fullWidth
                loading={isSubmitting}
                iconName="Send"
                iconPosition="right"
                className="bg-conversion hover:bg-conversion/90"
              >
                {isSubmitting ? 'Sending...' : 'Get Free Consultation'}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <Icon name="Shield" size={16} className="inline mr-2" />
                Your information is secure and will never be shared with third parties.
              </p>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Other Ways to Reach Us</h3>
              <p className="text-gray-600">
                Prefer a different way to get in touch? Choose the method that works best for you.
              </p>
            </div>

            <div className="grid gap-6">
              {contactMethods?.map((method, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${method?.color}/10`}>
                      <Icon name={method?.icon} size={24} color={`var(--color-${method?.color})`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-2">{method?.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{method?.description}</p>
                      <p className="font-semibold text-gray-900 mb-4">{method?.value}</p>
                      <button className={`inline-flex items-center space-x-2 text-${method?.color} font-semibold hover:text-${method?.color}/80 transition-colors duration-200`}>
                        <span>{method?.action}</span>
                        <Icon name="ArrowRight" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Quick Links */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 mt-8">
              <h4 className="font-bold text-gray-900 mb-4">Quick Questions?</h4>
              <div className="space-y-3">
                {[
                  "How long does a typical project take?",
                  "What's included in your fitness website packages?",
                  "Do you provide ongoing support and maintenance?",
                  "Can you integrate with existing fitness software?"
                ]?.map((question, index) => (
                  <button key={index} className="flex items-center justify-between w-full text-left text-gray-700 hover:text-primary transition-colors duration-200">
                    <span className="text-sm">{question}</span>
                    <Icon name="ChevronRight" size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h4 className="font-bold text-gray-900 mb-4">Why Choose DDK TECH?</h4>
              <div className="space-y-3">
                {[
                  { icon: "Award", text: "5+ years of fitness industry experience" },
                  { icon: "Users", text: "50+ successful fitness websites delivered" },
                  { icon: "Clock", text: "24-hour response time guarantee" },
                  { icon: "Shield", text: "100% satisfaction guarantee" }
                ]?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={item?.icon} size={16} color="var(--color-primary)" />
                    </div>
                    <span className="text-sm text-gray-700">{item?.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;