import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Wrench, HardDrive, Shield, Laptop, Printer, Package } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const iconMap = {
  wrench: <Wrench className="w-8 h-8" />,
  'hard-drive': <HardDrive className="w-8 h-8" />,
  shield: <Shield className="w-8 h-8" />,
  laptop: <Laptop className="w-8 h-8" />,
  printer: <Printer className="w-8 h-8" />,
  package: <Package className="w-8 h-8" />,
};

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="services-page">
      <div className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-outfit font-bold text-4xl sm:text-5xl text-slate-900 mb-4">Our Services</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Expert computer repair, upgrades, and maintenance services in Hyderabad</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-slate-50 rounded-3xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-teal-100"
              data-testid="service-card"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 mb-4">
                {iconMap[service.icon] || <Wrench className="w-8 h-8" />}
              </div>
              <h3 className="font-outfit font-semibold text-xl text-slate-900 mb-3" data-testid="service-name">{service.name}</h3>
              <p className="text-slate-600">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-teal-500 to-sky-400 rounded-3xl p-8 sm:p-12 text-center text-white">
          <h2 className="font-outfit font-bold text-3xl mb-4">Need a Custom Service?</h2>
          <p className="text-lg text-teal-50 mb-6">Contact us for personalized computer solutions and support</p>
          <a
            href="tel:09533069099"
            data-testid="call-for-service-button"
            className="inline-block bg-white text-teal-600 hover:bg-teal-50 rounded-full px-8 py-4 font-semibold transition-all"
          >
            Call: 095330 69099
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;