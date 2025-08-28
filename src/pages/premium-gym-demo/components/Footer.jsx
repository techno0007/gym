import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    membership: [
      { name: 'Gold Elite', href: '#membership' },
      { name: 'Platinum Reserve', href: '#membership' },
      { name: 'Diamond Legacy', href: '#membership' },
      { name: 'Application Process', href: '#apply' }
    ],
    amenities: [
      { name: 'Private Training Suites', href: '#amenities' },
      { name: 'Luxury Spa & Recovery', href: '#amenities' },
      { name: 'Executive Lounge', href: '#amenities' },
      { name: 'Nutrition Center', href: '#amenities' }
    ],
    services: [
      { name: 'Personal Training', href: '#personal-services' },
      { name: 'Massage Therapy', href: '#personal-services' },
      { name: 'Nutrition Planning', href: '#personal-services' },
      { name: 'Executive Health', href: '#personal-services' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Careers', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', href: '#' },
    { name: 'Twitter', icon: 'Twitter', href: '#' }
  ];

  const certifications = [
    'ACSM Certified',
    'NASM Accredited',
    'ISO 9001 Quality',
    'HIPAA Compliant'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-6 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Logo */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg flex items-center justify-center">
                    <Icon name="Crown" size={24} className="text-gray-900" />
                  </div>
                  <div>
                    <h3 
                      className="text-2xl font-bold"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      Premium Elite
                    </h3>
                    <p className="text-amber-400 text-sm font-medium">Exclusive Fitness</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  The pinnacle of luxury fitness experiences. Where exclusivity meets excellence in an environment designed for the discerning few.
                </p>

                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Icon name="MapPin" size={16} className="text-amber-400" />
                    <span className="text-gray-300 text-sm">1 Executive Plaza, Manhattan, NY</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="Phone" size={16} className="text-amber-400" />
                    <span className="text-gray-300 text-sm">+1 (212) 555-ELITE</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="Mail" size={16} className="text-amber-400" />
                    <span className="text-gray-300 text-sm">membership@premiumelite.com</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Links Sections */}
            <div className="lg:col-span-4 grid md:grid-cols-4 gap-8">
              {/* Membership */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-6 text-amber-400">Membership</h4>
                <ul className="space-y-3">
                  {footerLinks?.membership?.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link?.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Amenities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-6 text-amber-400">Amenities</h4>
                <ul className="space-y-3">
                  {footerLinks?.amenities?.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link?.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Services */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-6 text-amber-400">Services</h4>
                <ul className="space-y-3">
                  {footerLinks?.services?.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link?.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Company */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-6 text-amber-400">Company</h4>
                <ul className="space-y-3">
                  {footerLinks?.company?.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link?.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Certifications & Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
            {/* Certifications */}
            <div className="flex flex-wrap items-center space-x-6">
              {certifications?.map((cert, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-amber-400" />
                  <span className="text-gray-300 text-sm">{cert}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm mr-4">Follow Us:</span>
              {socialLinks?.map((social, index) => (
                <a
                  key={index}
                  href={social?.href}
                  className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-amber-400 hover:to-amber-500 rounded-full flex items-center justify-center transition-all duration-300 group"
                  aria-label={social?.name}
                >
                  <Icon 
                    name={social?.icon} 
                    size={18} 
                    className="text-gray-300 group-hover:text-gray-900 transition-colors duration-300" 
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Premium Elite Fitness. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link 
                to="/hub-homepage" 
                className="text-amber-400 hover:text-amber-300 transition-colors duration-300"
              >
                ← Back to GymHub Showcase
              </Link>
              <span className="text-gray-600">|</span>
              <span className="text-gray-400">
                Designed by <span className="text-amber-400 font-semibold">DDK TECH</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;