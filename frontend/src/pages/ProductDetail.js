import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, MessageCircle, ArrowLeft, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API}/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product.contact_for_price) {
      toast.info('Please contact us for pricing on this item');
      return;
    }
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWhatsAppEnquiry = () => {
    const message = `Hi! I'm interested in ${product.name}`;
    const whatsappUrl = `https://wa.me/919533069099?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-teal-600 border-r-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
          <button onClick={() => navigate('/shop')} className="text-teal-600 hover:underline">Back to Shop</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50" data-testid="product-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          data-testid="back-button"
          className="flex items-center gap-2 text-slate-600 hover:text-teal-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-3xl overflow-hidden shadow-soft">
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          <div>
            {product.brand && (
              <p className="text-sm text-teal-600 font-medium mb-2">{product.brand}</p>
            )}
            <h1 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 mb-4" data-testid="product-detail-name">{product.name}</h1>
            <p className="text-lg text-slate-600 mb-6">{product.description}</p>

            <div className="bg-teal-50 rounded-2xl p-6 mb-6">
              {product.contact_for_price ? (
                <div>
                  <p className="text-sm text-slate-600 mb-2">Price</p>
                  <p className="text-xl font-bold text-teal-600" data-testid="contact-price-text">Contact for Best Price</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-slate-600 mb-2">Price</p>
                  <p className="text-4xl font-bold text-slate-900" data-testid="product-detail-price">₹{product.price?.toLocaleString()}</p>
                </div>
              )}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-700">
                <Truck className="w-5 h-5 text-teal-600" />
                <span>Free local delivery in Kothapet</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <span>In-store pickup available</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock}
                data-testid="product-detail-add-to-cart"
                className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full px-8 py-4 text-lg font-semibold flex items-center justify-center gap-2 transition-all btn-primary"
              >
                <ShoppingBag className="w-5 h-5" />
                {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button
                onClick={handleWhatsAppEnquiry}
                data-testid="product-detail-whatsapp"
                className="bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-4 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
            </div>

            {!product.in_stock && (
              <p className="text-sm text-red-600 mt-4">This product is currently out of stock. Contact us for availability.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;