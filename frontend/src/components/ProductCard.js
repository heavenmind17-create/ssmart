import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.contact_for_price) {
      toast.info('Please contact us for pricing on this item');
      return;
    }
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    const message = `Hi! I'm interested in ${product.name}`;
    const whatsappUrl = `https://wa.me/919533069099?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Link to={`/product/${product.id}`} data-testid="product-card">
      <div className="product-card bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-teal-200 group">
        <div className="relative overflow-hidden aspect-square bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && (
            <span className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider" data-testid="featured-badge">
              Featured
            </span>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
              <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-semibold">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-5">
          {product.brand && (
            <p className="text-xs text-teal-600 font-medium mb-1">{product.brand}</p>
          )}
          <h3 className="font-outfit font-semibold text-slate-900 mb-2 line-clamp-2" data-testid="product-name">{product.name}</h3>
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between mb-4">
            {product.contact_for_price ? (
              <span className="text-sm text-teal-600 font-semibold" data-testid="contact-for-price">Contact for Best Price</span>
            ) : (
              <span className="text-2xl font-bold text-slate-900" data-testid="product-price">₹{product.price?.toLocaleString()}</span>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              data-testid="add-to-cart-button"
              className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 btn-primary"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              onClick={handleWhatsAppEnquiry}
              data-testid="whatsapp-enquiry-button"
              className="bg-green-500 hover:bg-green-600 text-white rounded-full p-2.5 transition-all duration-300"
              title="WhatsApp Enquiry"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;