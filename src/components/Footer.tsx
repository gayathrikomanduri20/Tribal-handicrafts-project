import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const footerSections = [
    {
      title: 'About TribalCrafts',
      links: [
        { name: 'Our Story', view: 'our-story' },
        { name: 'Cultural Mission', view: 'cultural-mission' },
        { name: 'Artisan Partners', view: 'artisan-partners' },
        { name: 'Heritage Preservation', view: 'heritage-preservation' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', view: 'help-center' },
        { name: 'Shipping Info', view: 'shipping-info' },
        { name: 'Returns', view: 'returns' },
        { name: 'Size Guide', view: 'size-guide' }
      ]
    },
    {
      title: 'Community',
      links: [
        { name: 'Become an Artisan', view: 'become-artisan' },
        { name: 'Cultural Consultant', view: 'cultural-consultant' },
        { name: 'Wholesale', view: 'wholesale' },
        { name: 'Press Kit', view: 'press-kit' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', view: 'privacy-policy' },
        { name: 'Terms of Service', view: 'terms-service' },
        { name: 'Cultural Guidelines', view: 'cultural-guidelines' },
        { name: 'Authenticity Policy', view: 'authenticity-policy' }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-amber-900 to-amber-950 text-amber-100">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V19C3 20.1 3.9 21 5 21H11V19H5V3H13V9H21Z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl text-amber-100 tracking-tight">TribalCrafts</h3>
                <p className="text-sm text-amber-300">Authentic Heritage</p>
              </div>
            </div>
            
            <p className="text-amber-200 leading-relaxed mb-6">
              Connecting you with authentic tribal handicrafts while preserving cultural heritage 
              and supporting artisan communities worldwide.
            </p>
            
            <div className="flex items-center space-x-2 text-amber-300 mb-4">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-sm">Made with respect for cultural traditions</span>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-amber-100 mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button 
                      onClick={() => onNavigate(link.view)}
                      className="text-amber-300 hover:text-amber-100 text-sm transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="mt-12 pt-8 border-t border-amber-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button 
              onClick={() => onNavigate('email-support')}
              className="flex items-center space-x-3 text-left hover:text-amber-200 transition-colors"
            >
              <Mail className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-amber-100 text-sm">Email Support</p>
                <p className="text-amber-300 text-sm">support@tribalcrafts.com</p>
              </div>
            </button>
            
            <button 
              onClick={() => onNavigate('phone-support')}
              className="flex items-center space-x-3 text-left hover:text-amber-200 transition-colors"
            >
              <Phone className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-amber-100 text-sm">Phone Support</p>
                <p className="text-amber-300 text-sm">1-800-TRIBAL-1</p>
              </div>
            </button>
            
            <button 
              onClick={() => onNavigate('cultural-center')}
              className="flex items-center space-x-3 text-left hover:text-amber-200 transition-colors"
            >
              <MapPin className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-amber-100 text-sm">Cultural Center</p>
                <p className="text-amber-300 text-sm">Santa Fe, New Mexico</p>
              </div>
            </button>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-amber-800">
          <div className="max-w-md">
            <h4 className="text-amber-100 mb-2">Stay Connected</h4>
            <p className="text-amber-300 text-sm mb-4">
              Get updates on new artisan collections and cultural stories
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-amber-800 border border-amber-700 rounded text-amber-100 placeholder-amber-400 focus:outline-none focus:border-amber-500"
              />
              <button 
                onClick={() => onNavigate('newsletter-subscribe')}
                className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-amber-950 border-t border-amber-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-amber-300 text-sm">
              © 2024 TribalCrafts. All rights reserved. | Cultural heritage protected and respected.
            </div>
            
            <div className="flex items-center space-x-6 text-amber-300 text-sm">
              <span>🌍 Carbon Neutral Shipping</span>
              <span>✓ Authenticity Guaranteed</span>
              <span>🤝 Fair Trade Certified</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-amber-900">
            <p className="text-amber-400 text-xs text-center">
              We acknowledge and honor the indigenous peoples whose ancestral lands we work on, 
              and we are committed to supporting tribal sovereignty and cultural preservation.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}