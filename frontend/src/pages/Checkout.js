import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { CreditCard, Wallet, Banknote, Truck, Store } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    delivery_type: 'delivery',
    payment_method: 'online',
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setSubmitting(true);
    try {
      const orderData = {
        ...formData,
        items: cart.map(item => ({
          product_id: item.id,
          product_name: item.name,
          quantity: item.quantity,
          price: item.price || null,
        })),
        total_amount: getCartTotal(),
      };

      await axios.post(`${API}/orders`, orderData);
      toast.success('Order placed successfully! We\'ll contact you soon.');
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const cartTotal = getCartTotal();

  return (
    <div className="min-h-screen bg-slate-50" data-testid="checkout-page">
      <div className="hero-gradient py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-outfit font-bold text-4xl sm:text-5xl text-slate-900 mb-2">Checkout</h1>
          <p className="text-slate-600">Complete your order</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <h2 className="font-outfit font-bold text-xl text-slate-900 mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="customer_name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="customer_name"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  required
                  data-testid="checkout-name-input"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="customer_email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  required
                  data-testid="checkout-email-input"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="customer_phone" className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                <input
                  type="tel"
                  id="customer_phone"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  required
                  data-testid="checkout-phone-input"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <h2 className="font-outfit font-bold text-xl text-slate-900 mb-4">Delivery Option</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.delivery_type === 'delivery' ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200'
              }`}>
                <input
                  type="radio"
                  name="delivery_type"
                  value="delivery"
                  checked={formData.delivery_type === 'delivery'}
                  onChange={handleChange}
                  data-testid="delivery-option"
                  className="text-teal-600 focus:ring-teal-500"
                />
                <Truck className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="font-semibold text-slate-900">Home Delivery</p>
                  <p className="text-sm text-slate-600">Free in Kothapet</p>
                </div>
              </label>
              <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.delivery_type === 'pickup' ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200'
              }`}>
                <input
                  type="radio"
                  name="delivery_type"
                  value="pickup"
                  checked={formData.delivery_type === 'pickup'}
                  onChange={handleChange}
                  data-testid="pickup-option"
                  className="text-teal-600 focus:ring-teal-500"
                />
                <Store className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="font-semibold text-slate-900">In-Store Pickup</p>
                  <p className="text-sm text-slate-600">Visit our shop</p>
                </div>
              </label>
            </div>

            {formData.delivery_type === 'delivery' && (
              <div className="mt-4">
                <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-2">Delivery Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={3}
                  data-testid="address-input"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 outline-none transition-all resize-none"
                />
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <h2 className="font-outfit font-bold text-xl text-slate-900 mb-4">Payment Method</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.payment_method === 'online' ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200'
              }`}>
                <input
                  type="radio"
                  name="payment_method"
                  value="online"
                  checked={formData.payment_method === 'online'}
                  onChange={handleChange}
                  data-testid="online-payment-option"
                  className="text-teal-600 focus:ring-teal-500"
                />
                <Wallet className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="font-semibold text-slate-900">Online Payment</p>
                  <p className="text-sm text-slate-600">UPI, Cards, Net Banking</p>
                </div>
              </label>
              <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.payment_method === 'cod' ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200'
              }`}>
                <input
                  type="radio"
                  name="payment_method"
                  value="cod"
                  checked={formData.payment_method === 'cod'}
                  onChange={handleChange}
                  data-testid="cod-payment-option"
                  className="text-teal-600 focus:ring-teal-500"
                />
                <Banknote className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="font-semibold text-slate-900">Cash on Delivery</p>
                  <p className="text-sm text-slate-600">Pay when you receive</p>
                </div>
              </label>
            </div>
          </div>

          <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100">
            <h3 className="font-outfit font-bold text-lg text-slate-900 mb-3">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-slate-700">{item.name} x {item.quantity}</span>
                  {item.price ? (
                    <span className="font-semibold text-slate-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                  ) : (
                    <span className="text-teal-600 font-semibold">Contact</span>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-teal-200 pt-3 flex justify-between items-center">
              <span className="text-lg font-semibold text-slate-900">Total</span>
              <span className="text-2xl font-bold text-slate-900" data-testid="checkout-total">₹{cartTotal.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            data-testid="place-order-button"
            className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full px-8 py-4 text-lg font-semibold transition-all btn-primary"
          >
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;