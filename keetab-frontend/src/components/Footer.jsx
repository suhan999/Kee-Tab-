import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const handleLinkClick = (sectionId, e) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">KEE-TAB</h3>
            <p className="text-slate-300 mb-4">
              Your trusted partner in discovering amazing books and building your personal library.
            </p>
            <div className="flex space-x-4">
              <span className="text-2xl cursor-pointer hover:text-slate-300">*</span>
              <span className="text-2xl cursor-pointer hover:text-slate-300">*</span>
              <span className="text-2xl cursor-pointer hover:text-slate-300">*</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" onClick={(e) => handleLinkClick('home', e)} className="text-slate-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#features" onClick={(e) => handleLinkClick('features', e)} className="text-slate-300 hover:text-white transition-colors">Features</a></li>
              <li><a href="#categories" onClick={(e) => handleLinkClick('categories', e)} className="text-slate-300 hover:text-white transition-colors">Categories</a></li>
              <li><a href="#reviews" onClick={(e) => handleLinkClick('reviews', e)} className="text-slate-300 hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-slate-300 mb-4">Subscribe to get updates on new arrivals and special offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-md text-slate-900 focus:outline-none"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>


        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="text-center mb-6">
            <p className="text-slate-300 mb-2">
              (c) 2025 KEE-TAB. All rights reserved. Made with care for book lovers.
            </p>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 max-w-md mx-auto">
            <h4 className="text-lg font-semibold text-white mb-4 text-center">Website Owner</h4>
            <div className="space-y-2">
              <div className="text-center">
                <p className="text-sm text-slate-400">Owner</p>
                <p className="text-white font-medium">Mr. Suhan Rajchal</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-400">Email</p>
                <a href="mailto:suhanrajchal05@gmail.com" className="text-blue-400 hover:text-blue-300 break-all">
                  suhanrajchal05@gmail.com
                </a>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-400">Phone</p>
                <a href="tel:+977-9840188853" className="text-blue-400 hover:text-blue-300">
                  +977 9840188853
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
