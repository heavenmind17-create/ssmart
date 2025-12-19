import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Star, Laptop, Monitor, Wrench, Truck, ShieldCheck, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, testimonialsRes] = await Promise.all([
          axios.get(`${API}/products`),
          axios.get(`${API}/testimonials`)
        ]);
        setFeaturedProducts(productsRes.data.filter(p => p.featured).slice(0, 4));
        setTestimonials(testimonialsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const features = [
    { icon: <Laptop className="w-6 h-6" />, title: 'Wide Selection', text: 'Laptops, desktops & accessories' },
    { icon: <ShieldCheck className="w-6 h-6" />, title: 'Trusted Quality', text: '4.9★ rating, 150+ reviews' },
    { icon: <Truck className="w-6 h-6" />, title: 'Local Delivery', text: 'Free delivery in Kothapet' },
    { icon: <Wrench className="w-6 h-6" />, title: 'Expert Service', text: 'Repair & upgrade support' },
  ];

  return (
    <div data-testid="home-page">
      <section className="hero-gradient section-padding" data-testid="hero-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="col-span-full lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-100 mb-4">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>4.9 Rating • 150+ Reviews</span>
              </div>
              <h1 className="font-outfit font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 mb-4 tracking-tight leading-tight" data-testid="hero-title">
                The Best Computer Shop in Hyderabad
              </h1>
              <p className="text-base sm:text-lg text-slate-600 mb-6">
                Your trusted partner for laptops, desktops, accessories, and expert repairs. <span className="text-teal-600 font-semibold">Women-owned</span> • <span className="text-pink-500 font-semibold">LGBTQ+ friendly</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  data-testid="hero-shop-now-button"
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-teal-500/25 transition-all btn-primary text-center"
                >
                  Shop Now
                </Link>
                <a
                  href="tel:09533069099"
                  data-testid="hero-call-button"
                  className="bg-white text-slate-900 border-2 border-slate-200 hover:border-teal-500 hover:text-teal-600 rounded-full px-6 py-4 font-medium transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-full lg:col-span-7"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/15601239/pexels-photo-15601239.jpeg"
                  alt="High-performance gaming PC"
                  className="rounded-3xl shadow-hover w-full"
                />
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 hidden sm:block">
                  <img
                    src="https://images.pexels.com/photos/6347543/pexels-photo-6347543.jpeg"
                    alt="Smiling business owner"
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-teal-50/50 border-y border-teal-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                  {feature.icon}
                </div>
                <h3 className="font-outfit font-semibold text-slate-900 text-sm">{feature.title}</h3>
                <p className="text-xs text-slate-600">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="section-padding" data-testid="featured-products-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 mb-4">Featured Products</h2>
              <p className="text-slate-600">Hand-picked selection of our best deals</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/shop"
                data-testid="view-all-products-button"
                className="inline-block bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-3 font-semibold transition-all"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="bg-slate-50 section-padding" data-testid="testimonials-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 mb-4">What Our Customers Say</h2>
              <p className="text-slate-600">Trusted by 150+ happy customers in Hyderabad</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-soft">
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-gradient-to-br from-teal-500 to-sky-400 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl mb-4">Visit Us in Kothapet</h2>
          <p className="text-lg text-teal-50 mb-8">1-2-83, Masjid Lane, New Nagole Main Rd, beside HP Petrol Bunk</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              data-testid="get-directions-button"
              className="bg-white text-teal-600 hover:bg-teal-50 rounded-full px-8 py-4 font-semibold transition-all"
            >
              Get Directions
            </Link>
            <a
              href="tel:09533069099"
              className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8 py-4 font-semibold transition-all"
            >
              Call: 095330 69099
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;