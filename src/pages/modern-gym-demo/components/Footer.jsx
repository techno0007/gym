import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const quickLinks = [
    { name: 'Memberships', href: '#memberships' },
    { name: 'Classes', href: '#classes' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Facilities', href: '#facilities' }
  ];

  const supportLinks = [
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Member Portal', href: '#portal' },
    { name: 'Support', href: '#support' }
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Membership Agreement', href: '#agreement' },
    { name: 'Cancellation Policy', href: '#cancellation' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: 'Facebook', href: '#facebook' },
    { name: 'Instagram', icon: 'Instagram', href: '#instagram' },
    { name: 'Twitter', icon: 'Twitter', href: '#twitter' },
    { name: 'YouTube', icon: 'Youtube', href: '#youtube' }
  ];

  const contactInfo = {
    address: '123 Fitness Street, Wellness District, City 12345',
    phone: '(555) 123-4567',
    email: 'info@fitcoremodern.com',
    hours: {
      weekdays: 'Mon-Fri: 5:00 AM - 11:00 PM',
      weekends: 'Sat-Sun: 6:00 AM - 10:00 PM'
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">FitCore</h3>
                <p className="text-orange-400 text-sm">Modern Gym</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your fitness journey with state-of-the-art equipment, expert trainers, and a supportive community dedicated to helping you achieve your goals.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors duration-200"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks?.map((link) => (
                <li key={link?.name}>
                  <a
                    href={link?.href}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center group"
                  >
                    <Icon name="ChevronRight" size={16} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link?.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              {supportLinks?.map((link) => (
                <li key={link?.name}>
                  <a
                    href={link?.href}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center group"
                  >
                    <Icon name="ChevronRight" size={16} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link?.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Icon name="MapPin" size={20} className="text-orange-400 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm">{contactInfo?.address}</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={20} className="text-orange-400 flex-shrink-0" />
                <a href={`tel:${contactInfo?.phone}`} className="text-gray-300 hover:text-orange-400 transition-colors">
                  {contactInfo?.phone}
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={20} className="text-orange-400 flex-shrink-0" />
                <a href={`mailto:${contactInfo?.email}`} className="text-gray-300 hover:text-orange-400 transition-colors">
                  {contactInfo?.email}
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <Icon name="Clock" size={20} className="text-orange-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>{contactInfo?.hours?.weekdays}</p>
                  <p>{contactInfo?.hours?.weekends}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-300 mb-6">
              Get the latest fitness tips, class schedules, and exclusive member offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <Button
                variant="default"
                className="bg-orange-600 hover:bg-orange-700 px-6"
                iconName="Send"
                iconPosition="right"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} FitCore Modern Gym. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {legalLinks?.map((link, index) => (
                <React.Fragment key={link?.name}>
                  <a
                    href={link?.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-200"
                  >
                    {link?.name}
                  </a>
                  {index < legalLinks?.length - 1 && (
                    <span className="text-gray-600">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* DDK TECH Credit */}
            <div className="text-gray-400 text-sm">
              <span>Powered by </span>
              <Link
                to="/hub-homepage"
                className="text-orange-400 hover:text-orange-300 transition-colors duration-200 font-medium"
              >
                DDK TECH
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Emergency Contact Banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Icon name="AlertTriangle" size={16} />
            <span>Emergency: Call 911 | Gym Emergency: {contactInfo?.phone}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;