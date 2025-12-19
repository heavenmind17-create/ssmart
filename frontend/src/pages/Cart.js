import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();

  const handleRemove = (productId, productName) => {
    removeFromCart(productId);
    toast.success(`${productName} removed from cart`);
  };

  const handleQuantityChange = (productId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty >= 1) {
      updateQuantity(productId, newQty);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center" data-testid="empty-cart">
        <div className="text-center px-4">
          <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="font-outfit font-bold text-2xl text-slate-900 mb-2">Your cart is empty</h2>
          <p className="text-slate-600 mb-6">Add some products to get started</p>
          <Link
            to="/shop"
            data-testid="continue-shopping-button"
            className="inline-block bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-3 font-semibold transition-all"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const cartTotal = getCartTotal();
  const hasContactPriceItems = cart.some(item => !item.price);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="cart-page">
      <div className="hero-gradient py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-outfit font-bold text-4xl sm:text-5xl text-slate-900 mb-2">Shopping Cart</h1>
          <p className="text-slate-600">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-6 shadow-soft" data-testid="cart-item">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="font-outfit font-semibold text-lg text-slate-900 mb-1" data-testid="cart-item-name">{item.name}</h3>
                    {item.brand && <p className="text-sm text-slate-500 mb-2">{item.brand}</p>}
                    {item.price ? (
                      <p className="text-lg font-bold text-teal-600" data-testid="cart-item-price">₹{item.price.toLocaleString()}</p>
                    ) : (
                      <p className="text-sm text-teal-600 font-semibold">Contact for price</p>
                    )}
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => handleRemove(item.id, item.name)}
                      data-testid="remove-item-button"
                      className="text-red-500 hover:text-red-700 p-2 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 bg-slate-100 rounded-full p-1">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                        data-testid="decrease-quantity-button"
                        className="w-8 h-8 rounded-full bg-white hover:bg-teal-50 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold" data-testid="item-quantity">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                        data-testid="increase-quantity-button"
                        className="w-8 h-8 rounded-full bg-white hover:bg-teal-50 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
              <h2 className="font-outfit font-bold text-xl text-slate-900 mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  {hasContactPriceItems ? (
                    <span className="text-teal-600 font-semibold">Contact us</span>
                  ) : (
                    <span className="font-semibold" data-testid="cart-subtotal">₹{cartTotal.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery</span>
                  <span className="text-green-600 font-semibold">Free</span>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between">
                  <span className="font-semibold text-slate-900">Total</span>
                  {hasContactPriceItems ? (
                    <span className="text-xl font-bold text-teal-600">Contact us</span>
                  ) : (
                    <span className="text-xl font-bold text-slate-900" data-testid="cart-total">₹{cartTotal.toLocaleString()}</span>
                  )}
                </div>
              </div>
              {hasContactPriceItems && (
                <p className="text-sm text-amber-600 mb-4 bg-amber-50 rounded-lg p-3">
                  Some items require price confirmation. Please contact us or proceed to checkout.
                </p>
              )}
              <button
                onClick={() => navigate('/checkout')}
                data-testid="proceed-to-checkout-button"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4 font-semibold transition-all btn-primary mb-3"
              >
                Proceed to Checkout
              </button>
              <Link
                to="/shop"
                data-testid="continue-shopping-link"
                className="block text-center text-teal-600 hover:underline font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;