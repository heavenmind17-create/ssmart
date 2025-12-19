import React from 'react';
import { Heart, Star, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50" data-testid="about-page">
      <div className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-outfit font-bold text-4xl sm:text-5xl text-slate-900 mb-4">About S S Mart Computers</h1>
          <p className="text-lg text-slate-600">Your trusted local computer shop in Kothapet, Hyderabad</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/6347543/pexels-photo-6347543.jpeg"
              alt="Business owner"
              className="rounded-3xl shadow-hover w-full"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-pink-700 text-sm font-medium border border-pink-100 mb-4">
              <Heart className="w-4 h-4" />
              <span>Women-owned Business</span>
            </div>
            <h2 className="font-outfit font-bold text-3xl text-slate-900 mb-4">Built on Trust & Expertise</h2>
            <p className="text-slate-600 mb-4">
              S S Mart Computers has been serving the Kothapet community with honest pricing, expert guidance, and reliable computer solutions. As a proud women-owned and LGBTQ+ friendly business, we believe in creating an inclusive space for everyone.
            </p>
            <p className="text-slate-600 mb-4">
              Our commitment to quality products and exceptional customer service has earned us a 4.9-star rating from over 150 happy customers. We're not just a computer shop — we're your trusted technology partner.
            </p>
            <p className="text-slate-600">
              Whether you need a new laptop, computer accessories, or expert repair services, our knowledgeable team is here to help you find the perfect solution for your needs and budget.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white rounded-2xl p-6 text-center shadow-soft">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-teal-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">4.9</p>
            <p className="text-sm text-slate-600">Google Rating</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-soft">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-teal-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">150+</p>
            <p className="text-sm text-slate-600">Happy Customers</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-soft">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Heart className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-xl font-bold text-slate-900 mb-1">Women</p>
            <p className="text-sm text-slate-600">Owned Business</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-soft">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-teal-600" />
            </div>
            <p className="text-xl font-bold text-slate-900 mb-1">Trusted</p>
            <p className="text-sm text-slate-600">Local Expert</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-500 to-sky-400 rounded-3xl p-8 sm:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-outfit font-bold text-3xl mb-4">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div>
                <h3 className="font-semibold text-xl mb-2">Fair Pricing</h3>
                <p className="text-teal-50">No hidden costs, just honest and transparent pricing</p>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-2">Expert Guidance</h3>
                <p className="text-teal-50">Personalized recommendations for your needs</p>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-2">Reliable Service</h3>
                <p className="text-teal-50">Quality products and after-sales support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;