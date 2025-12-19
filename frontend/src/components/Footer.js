import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Star, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-sky-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">SS</span>
              </div>
              <div>
                <h3 className="font-outfit font-bold text-lg text-slate-900">S S Mart Computers</h3>
              </div>
            </div>
            <p className="text-slate-600 text-sm mb-4">The Best Computer Shop in Hyderabad. Trusted by 150+ customers.</p>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-700">4.9 (150+ reviews)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Heart className="w-4 h-4 text-pink-500" />
              <span>Women-owned • LGBTQ+ friendly</span>
            </div>
          </div>

          <div>
            <h4 className="font-outfit font-semibold text-slate-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-slate-600 hover:text-teal-600 text-sm transition-colors">Shop Products</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-teal-600 text-sm transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-teal-600 text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-600 hover:text-teal-600 text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-outfit font-semibold text-slate-900 mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                <span>1-2-83, Masjid Lane, New Nagole Main Rd, beside HP Petrol Bunk, Kothapet, Hyderabad - 500102</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-teal-600" />
                <a href="tel:09533069099" className="hover:text-teal-600 transition-colors">095330 69099</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-teal-600" />
                <span>info@ssmartcomputers.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 text-center">
          <p className="text-sm text-slate-600">© 2025 S S Mart Computers. All rights reserved. Built with care in Hyderabad.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;