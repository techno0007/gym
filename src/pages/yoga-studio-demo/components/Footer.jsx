import React from 'react';
import { Link } from 'react-router-dom';

import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { convertAndFormatToINRSymbol } from '../../../utils/currencyUtils';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Class Schedule', href: '#schedule' },
    { name: 'Our Teachers', href: '#teachers' },
    { name: 'Workshops', href: '#workshops' },
    { name: 'Retreats', href: '#retreats' },
    { name: 'Blog', href: '#blog' }
  ];

  const classTypes = [
    { name: 'Vinyasa Flow', href: '#vinyasa' },
    { name: 'Hatha Yoga', href: '#hatha' },
    { name: 'Restorative Yoga', href: '#restorative' },
    { name: 'Power Yoga', href: '#power' },
    { name: 'Yin Yoga', href: '#yin' },
    { name: 'Meditation', href: '#meditation' }
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Cancellation Policy', href: '#cancellation' },
    { name: 'Waiver & Release', href: '#waiver' }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#instagram', color: 'hover:text-pink-500' },
    { name: 'Facebook', icon: 'Facebook', href: '#facebook', color: 'hover:text-blue-500' },
    { name: 'YouTube', icon: 'Youtube', href: '#youtube', color: 'hover:text-red-500' },
    { name: 'Twitter', icon: 'Twitter', href: '#twitter', color: 'hover:text-blue-400' }
  ];

  return (
    <footer className="bg-gradient-to-b from-green-900 to-green-800 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Studio Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-amber-400 rounded-lg flex items-center justify-center">
                <Icon name="Heart" size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Serenity</h3>
                <p className="text-green-200 text-sm">Yoga Studio</p>
              </div>
            </div>
            
            <p className="text-green-100 mb-6 leading-relaxed">
              A sacred space for transformation, healing, and connection. Join our community and discover the peace that lies within.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center">
                <Icon name="MapPin" size={16} className="mr-3 text-green-300" />
                <span className="text-sm text-green-100">123 Peaceful Lane, Wellness District, CA 90210</span>
              </div>
              <div className="flex items-center">
                <Icon name="Phone" size={16} className="mr-3 text-green-300" />
                <span className="text-sm text-green-100">(555) 123-YOGA</span>
              </div>
              <div className="flex items-center">
                <Icon name="Mail" size={16} className="mr-3 text-green-300" />
                <span className="text-sm text-green-100">hello@serenityyoga.com</span>
              </div>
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
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link?.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Class Types */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Class Types</h4>
            <ul className="space-y-3">
              {classTypes?.map((classType) => (
                <li key={classType?.name}>
                  <a 
                    href={classType?.href}
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {classType?.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Stay Connected</h4>
            <p className="text-green-100 text-sm mb-4">
              Subscribe to our newsletter for yoga tips, class updates, and mindfulness inspiration.
            </p>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm"
                />
                <Button
                  variant="default"
                  size="sm"
                  className="bg-green-600 hover:bg-green-500 text-white border-0"
                  iconName="Send"
                  iconPosition="right"
                  iconSize={14}
                >
                  Subscribe
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="text-sm font-medium mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                {socialLinks?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.href}
                    className={`w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-green-200 transition-all duration-200 ${social?.color} hover:bg-white/20 hover:scale-105`}
                    aria-label={social?.name}
                  >
                    <Icon name={social?.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Studio Hours */}
        <div className="mt-12 pt-8 border-t border-green-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Studio Hours</h4>
              <div className="space-y-2 text-sm text-green-100">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>6:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>7:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Pricing</h4>
              <div className="space-y-2 text-sm text-green-100">
                <div className="flex justify-between">
                  <span>Drop-in Class</span>
                  <span>{convertAndFormatToINRSymbol(25)}</span>
                </div>
                <div className="flex justify-between">
                  <span>10-Class Package</span>
                  <span>{convertAndFormatToINRSymbol(220)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Unlimited Monthly</span>
                  <span>{convertAndFormatToINRSymbol(150)}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Certifications</h4>
              <div className="space-y-2 text-sm text-green-100">
                <div className="flex items-center">
                  <Icon name="Award" size={14} className="mr-2 text-green-300" />
                  <span>Yoga Alliance Registered</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Shield" size={14} className="mr-2 text-green-300" />
                  <span>Fully Insured Studio</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Heart" size={14} className="mr-2 text-green-300" />
                  <span>Trauma-Informed Yoga</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-green-700 bg-green-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-green-200">
              © {currentYear} Serenity Yoga Studio. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {policies?.map((policy) => (
                <a
                  key={policy?.name}
                  href={policy?.href}
                  className="text-sm text-green-200 hover:text-white transition-colors duration-200"
                >
                  {policy?.name}
                </a>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-green-200">Powered by</span>
              <Link 
                to="/hub-homepage"
                className="text-sm text-white hover:text-green-200 transition-colors duration-200 font-medium"
              >
                DDK TECH
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;