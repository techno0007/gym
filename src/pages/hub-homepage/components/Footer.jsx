import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const demoLinks = [
    { name: 'Modern Gym', path: '/modern-gym-demo' },
    { name: 'Yoga Studio', path: '/yoga-studio-demo' },
    { name: 'CrossFit Club', path: '/cross-fit-club-demo' },
    { name: 'Personal Trainer', path: '/personal-trainer-demo' },
    { name: 'Premium Gym', path: '/premium-gym-demo' }
  ];

  const companyLinks = [
    { name: 'About DDK TECH', path: '#' },
    { name: 'Our Process', path: '#' },
    { name: 'Case Studies', path: '#' },
    { name: 'Blog', path: '#' },
    { name: 'Careers', path: '#' }
  ];

  const serviceLinks = [
    { name: 'Web Design', path: '#' },
    { name: 'Development', path: '#' },
    { name: 'SEO Optimization', path: '#' },
    { name: 'Maintenance', path: '#' },
    { name: 'Consulting', path: '#' }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: 'Linkedin', url: '#' },
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'Facebook', icon: 'Facebook', url: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/hub-homepage" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-lg">
                  <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tight">DDK TECH</span>
                <span className="text-sm text-gray-400 font-medium -mt-1">Fitness Website Specialists</span>
              </div>
            </Link>
            
            <p className="text-gray-300 leading-relaxed max-w-md">
              Transforming fitness businesses through powerful digital experiences. We specialize in creating websites that convert visitors into members and drive real business growth.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={16} color="var(--color-primary)" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} color="var(--color-primary)" />
                <span className="text-gray-300">hello@ddktech.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} color="var(--color-primary)" />
                <span className="text-gray-300">Austin, Texas, USA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.url}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-200"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Demo Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Demo Gallery</h3>
            <ul className="space-y-3">
              {demoLinks?.map((link) => (
                <li key={link?.path}>
                  <Link
                    to={link?.path}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 flex items-center space-x-2 group"
                  >
                    <Icon name="ArrowRight" size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <span>{link?.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Company</h3>
            <ul className="space-y-3">
              {companyLinks?.map((link) => (
                <li key={link?.path}>
                  <a
                    href={link?.path}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 flex items-center space-x-2 group"
                  >
                    <Icon name="ArrowRight" size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <span>{link?.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {serviceLinks?.map((link) => (
                <li key={link?.path}>
                  <a
                    href={link?.path}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 flex items-center space-x-2 group"
                  >
                    <Icon name="ArrowRight" size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <span>{link?.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Stay Updated</h3>
              <p className="text-gray-300">
                Get the latest fitness industry insights and digital marketing tips delivered to your inbox.
              </p>
            </div>
            <div className="flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200"
              />
              <button className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2">
                <span>Subscribe</span>
                <Icon name="Send" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <p className="text-gray-400 text-sm">
                © {currentYear} DDK TECH. All rights reserved.
              </p>
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-200">
                  Cookie Policy
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Icon name="Shield" size={16} />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Icon name="Award" size={16} />
                <span>Industry Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;