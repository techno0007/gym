import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Success Stories', href: '#success-stories' },
    { name: 'About', href: '#about' },
    { name: 'Resources', href: '#resources' },
    { name: 'Book Session', href: '#booking' }
  ];

  const services = [
    { name: 'Personal Training', href: '#services' },
    { name: 'Group Training', href: '#services' },
    { name: 'Nutrition Coaching', href: '#services' },
    { name: 'Virtual Training', href: '#services' },
    { name: 'Fitness Assessment', href: '#booking' }
  ];

  const resources = [
    { name: 'Workout Videos', href: '#resources' },
    { name: 'Nutrition Tips', href: '#resources' },
    { name: 'Progress Tools', href: '#resources' },
    { name: 'Exercise Library', href: '#resources' },
    { name: 'Meal Plans', href: '#resources' }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'Facebook', icon: 'Facebook', href: '#' },
    { name: 'YouTube', icon: 'Youtube', href: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', href: '#' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Alex Rodriguez</h3>
                <p className="text-emerald-400 text-sm">Certified Personal Trainer</p>
              </div>
            </div>
            
            <p className="text-slate-300 leading-relaxed max-w-md">
              Transform your body and life with personalized training programs designed for lasting results. Your fitness journey starts here.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={18} color="#10b981" />
                <span className="text-slate-300">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={18} color="#10b981" />
                <span className="text-slate-300">alex@personaltrainer.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={18} color="#10b981" />
                <span className="text-slate-300">123 Fitness Ave, City, ST 12345</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.href}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-colors duration-200"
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
                    className="text-slate-300 hover:text-emerald-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Icon name="ArrowRight" size={14} />
                    <span>{link?.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services?.map((service) => (
                <li key={service?.name}>
                  <a
                    href={service?.href}
                    className="text-slate-300 hover:text-emerald-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Icon name="ArrowRight" size={14} />
                    <span>{service?.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources?.map((resource) => (
                <li key={resource?.name}>
                  <a
                    href={resource?.href}
                    className="text-slate-300 hover:text-emerald-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Icon name="ArrowRight" size={14} />
                    <span>{resource?.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-slate-800 rounded-2xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-3">Stay Motivated</h4>
              <p className="text-slate-300">
                Get weekly fitness tips, workout ideas, and motivation delivered to your inbox.
              </p>
            </div>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
              <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                <span>Subscribe</span>
                <Icon name="Send" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-slate-800/50 rounded-xl p-6 mb-12">
          <h4 className="text-lg font-semibold mb-4 text-center">Professional Certifications</h4>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} color="#10b981" />
              <span className="text-slate-300">NASM-CPT Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} color="#10b981" />
              <span className="text-slate-300">Precision Nutrition Level 1</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Heart" size={20} color="#10b981" />
              <span className="text-slate-300">CPR/AED Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="GraduationCap" size={20} color="#10b981" />
              <span className="text-slate-300">Exercise Science Degree</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              © {currentYear} Alex Rodriguez Personal Training. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-emerald-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors duration-200">
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>

        {/* DDK TECH Attribution */}
        <div className="mt-8 pt-8 border-t border-slate-700">
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-2">
              Website designed and developed by
            </p>
            <Link 
              to="/hub-homepage" 
              className="inline-flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors duration-200"
            >
              <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded flex items-center justify-center">
                <Icon name="Zap" size={12} color="white" />
              </div>
              <span className="font-semibold">DDK TECH</span>
            </Link>
            <p className="text-slate-500 text-xs mt-1">
              Premium fitness website solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;