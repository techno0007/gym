import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import { convertAndFormatToINRSymbol } from '../../../utils/currencyUtils';

const BookingSystem = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    injuries: '',
    newsletter: false,
    terms: false
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const classOptions = [
    { value: 'vinyasa-flow', label: 'Vinyasa Flow', description: 'Dynamic flowing sequences' },
    { value: 'hatha-basics', label: 'Hatha Basics', description: 'Gentle introduction to yoga' },
    { value: 'restorative', label: 'Restorative Yoga', description: 'Deep relaxation practice' },
    { value: 'power-yoga', label: 'Power Yoga', description: 'Vigorous fitness-based practice' },
    { value: 'yin-yoga', label: 'Yin Yoga', description: 'Slow-paced, meditative practice' },
    { value: 'meditation', label: 'Meditation & Mindfulness', description: 'Guided meditation sessions' },
    { value: 'prenatal', label: 'Prenatal Yoga', description: 'Safe practice for expecting mothers' },
    { value: 'ashtanga', label: 'Ashtanga Primary Series', description: 'Traditional sequence practice' }
  ];

  const dateOptions = [
    { value: '2024-09-02', label: 'Monday, September 2' },
    { value: '2024-09-03', label: 'Tuesday, September 3' },
    { value: '2024-09-04', label: 'Wednesday, September 4' },
    { value: '2024-09-05', label: 'Thursday, September 5' },
    { value: '2024-09-06', label: 'Friday, September 6' },
    { value: '2024-09-07', label: 'Saturday, September 7' },
    { value: '2024-09-08', label: 'Sunday, September 8' }
  ];

  const timeOptions = [
    { value: '07:00', label: '7:00 AM - Morning Practice' },
    { value: '09:30', label: '9:30 AM - Mid-Morning Flow' },
    { value: '12:00', label: '12:00 PM - Lunch Break Yoga' },
    { value: '18:00', label: '6:00 PM - Evening Unwind' },
    { value: '19:30', label: '7:30 PM - Sunset Flow' }
  ];

  const experienceOptions = [
    { value: 'beginner', label: 'Beginner', description: 'New to yoga or less than 6 months' },
    { value: 'intermediate', label: 'Intermediate', description: '6 months to 2 years of practice' },
    { value: 'advanced', label: 'Advanced', description: 'More than 2 years of regular practice' },
    { value: 'teacher', label: 'Yoga Teacher', description: 'Certified yoga instructor' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setCurrentStep(4); // Success step
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Select Your Class';
      case 2: return 'Personal Information';
      case 3: return 'Review & Confirm';
      case 4: return 'Booking Confirmed!';
      default: return 'Book Your Class';
    }
  };

  const isStep1Valid = selectedClass && selectedDate && selectedTime;
  const isStep2Valid = formData?.firstName && formData?.lastName && formData?.email && formData?.experience && formData?.terms;

  const convertUSDToINR = (usdAmount) => {
    const exchangeRate = 83.5; // Approximate USD to INR rate
    return Math.round(usdAmount * exchangeRate);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-4">
            Book Your Class
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Reserve Your
            <span className="block text-green-600 italic">Sacred Space</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join us for a transformative yoga experience. Book your spot in just a few simple steps.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3]?.map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  currentStep >= step 
                    ? 'bg-green-600 text-white shadow-elevation' 
                    : currentStep === step - 1 
                      ? 'bg-green-100 text-green-600 border-2 border-green-600' :'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2 rounded-full transition-all duration-300 ${
                    currentStep > step ? 'bg-green-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-semibold text-gray-900">{getStepTitle()}</h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-elevation-lg p-8">
          {/* Step 1: Class Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <Select
                  label="Choose Your Class"
                  description="Select the type of yoga class you'd like to attend"
                  options={classOptions}
                  value={selectedClass}
                  onChange={setSelectedClass}
                  placeholder="Select a class type"
                  searchable
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Preferred Date"
                  options={dateOptions}
                  value={selectedDate}
                  onChange={setSelectedDate}
                  placeholder="Choose a date"
                  required
                />

                <Select
                  label="Preferred Time"
                  options={timeOptions}
                  value={selectedTime}
                  onChange={setSelectedTime}
                  placeholder="Choose a time"
                  required
                />
              </div>

              {selectedClass && selectedDate && selectedTime && (
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-start space-x-3">
                    <Icon name="Calendar" size={20} className="text-green-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Your Selection</h4>
                      <p className="text-gray-700">
                        <span className="font-medium">
                          {classOptions?.find(c => c?.value === selectedClass)?.label}
                        </span>
                        <br />
                        {dateOptions?.find(d => d?.value === selectedDate)?.label} at {timeOptions?.find(t => t?.value === selectedTime)?.label}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  variant="default"
                  onClick={handleNextStep}
                  disabled={!isStep1Valid}
                  className="bg-green-600 hover:bg-green-700"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={16}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Personal Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  type="text"
                  value={formData?.firstName}
                  onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                  placeholder="Enter your first name"
                  required
                />

                <Input
                  label="Last Name"
                  type="text"
                  value={formData?.lastName}
                  onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                  placeholder="Enter your last name"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  placeholder="your.email@example.com"
                  required
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData?.phone}
                  onChange={(e) => handleInputChange('phone', e?.target?.value)}
                  placeholder="(555) 123-4567"
                />
              </div>

              <Select
                label="Yoga Experience Level"
                description="Help us understand your practice level"
                options={experienceOptions}
                value={formData?.experience}
                onChange={(value) => handleInputChange('experience', value)}
                placeholder="Select your experience level"
                required
              />

              <Input
                label="Injuries or Physical Limitations"
                type="text"
                value={formData?.injuries}
                onChange={(e) => handleInputChange('injuries', e?.target?.value)}
                placeholder="Please describe any injuries or limitations (optional)"
                description="This helps our instructors provide appropriate modifications"
              />

              <div className="space-y-4">
                <Checkbox
                  label="Subscribe to our newsletter for yoga tips and class updates"
                  checked={formData?.newsletter}
                  onChange={(e) => handleInputChange('newsletter', e?.target?.checked)}
                />

                <Checkbox
                  label="I agree to the terms and conditions and waiver of liability"
                  description="Required for class participation"
                  checked={formData?.terms}
                  onChange={(e) => handleInputChange('terms', e?.target?.checked)}
                  required
                />
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  iconName="ArrowLeft"
                  iconPosition="left"
                  iconSize={16}
                >
                  Back
                </Button>
                <Button
                  variant="default"
                  onClick={handleNextStep}
                  disabled={!isStep2Valid}
                  className="bg-green-600 hover:bg-green-700"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={16}
                >
                  Review Booking
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Confirm */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Class:</span>
                    <span className="font-medium text-gray-900">
                      {classOptions?.find(c => c?.value === selectedClass)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium text-gray-900">
                      {dateOptions?.find(d => d?.value === selectedDate)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium text-gray-900">
                      {timeOptions?.find(t => t?.value === selectedTime)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Student:</span>
                    <span className="font-medium text-gray-900">
                      {formData?.firstName} {formData?.lastName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Experience Level:</span>
                    <span className="font-medium text-gray-900">
                      {experienceOptions?.find(e => e?.value === formData?.experience)?.label}
                    </span>
                  </div>
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-green-600">₹{convertUSDToINR(25)}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Drop-in class rate</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={20} className="text-blue-600 mt-1" />
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-2">What to Expect</h5>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Arrive 10-15 minutes early for check-in</li>
                      <li>• Bring a yoga mat or rent one for ₹{convertUSDToINR(3)}</li>
                      <li>• Wear comfortable, stretchy clothing</li>
                      <li>• Bring water and a towel</li>
                      <li>• Let the instructor know about any injuries</li>
                    </ul>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevStep}
                    iconName="ArrowLeft"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    loading={isSubmitting}
                    className="bg-green-600 hover:bg-green-700"
                    iconName="Check"
                    iconPosition="left"
                    iconSize={16}
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Success */}
          {currentStep === 4 && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Icon name="Check" size={32} className="text-green-600" />
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-600 mb-6">
                  Your yoga class has been successfully booked. We've sent a confirmation email to {formData?.email}.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-6 border border-green-200 text-left max-w-md mx-auto">
                <h4 className="font-semibold text-gray-900 mb-3">Booking Details</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Booking ID:</strong> YS-{Date.now()?.toString()?.slice(-6)}</div>
                  <div><strong>Class:</strong> {classOptions?.find(c => c?.value === selectedClass)?.label}</div>
                  <div><strong>Date & Time:</strong> {dateOptions?.find(d => d?.value === selectedDate)?.label} at {timeOptions?.find(t => t?.value === selectedTime)?.label?.split(' - ')?.[0]}</div>
                  <div><strong>Location:</strong> Serenity Yoga Studio</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                >
                  Add to Calendar
                </Button>
                <Button
                  variant="default"
                  className="bg-green-600 hover:bg-green-700"
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => {
                    setCurrentStep(1);
                    setSelectedClass('');
                    setSelectedDate('');
                    setSelectedTime('');
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      experience: '',
                      injuries: '',
                      newsletter: false,
                      terms: false
                    });
                  }}
                >
                  Book Another Class
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingSystem;