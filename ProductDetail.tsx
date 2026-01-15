/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Check, Star, Zap } from 'lucide-react';
import { CustomerLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';
import { CartItem } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = backend.getProduct(id || '');
  const [adding, setAdding] = useState(false);

  if (!product) {
    return <div className="p-20 text-center text-white">Product not found.</div>;
  }

  const addToCart = () => {
    setAdding(true);
    const cart: CartItem[] = JSON.parse(localStorage.getItem('dolor_cart') || '[]');
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('dolor_cart', JSON.stringify(cart));
    
    setTimeout(() => {
      setAdding(false);
      navigate('/cart');
    }, 500);
  };

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
           {/* Image */}
           <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
             <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
           </div>

           {/* Info */}
           <div className="flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-4">
               <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold">{product.category}</span>
               <div className="flex items-center text-yellow-500 text-sm">
                 <Star size={14} fill="currentColor" /> <span className="ml-1 text-gray-400">{product.rating} (120 reviews)</span>
               </div>
             </div>
             
             <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
             <p className="text-gray-400 text-lg mb-8 leading-relaxed">{product.description}</p>
             
             <div className="mb-8">
               <h3 className="text-sm font-bold text-gray-300 uppercase mb-3">Key Features</h3>
               <ul className="space-y-2">
                 {product.features.map((f, i) => (
                   <li key={i} className="flex items-center gap-3 text-gray-400">
                     <Zap size={16} className="text-blue-500" /> {f}
                   </li>
                 ))}
               </ul>
             </div>

             <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 mb-8">
               <div className="flex items-center justify-between mb-4">
                 <span className="text-3xl font-bold text-white">₦{product.price.toLocaleString()}</span>
                 <span className="text-green-500 text-sm flex items-center gap-1"><Check size={14} /> In Stock</span>
               </div>
               <button 
                 onClick={addToCart}
                 disabled={adding}
                 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
               >
                 {adding ? 'Adding...' : <><ShoppingCart size={20} /> Add to Cart</>}
               </button>
             </div>
             
             {/* Tech Specs Table */}
             <div>
                <h3 className="text-sm font-bold text-gray-300 uppercase mb-3">Technical Specifications</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                   {Object.entries(product.specs).map(([key, val]) => (
                     <div key={key} className="flex justify-between border-b border-gray-800 pb-2">
                        <span className="text-gray-500">{key}</span>
                        <span className="text-gray-200">{val}</span>
                     </div>
                   ))}
                </div>
             </div>
           </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default ProductDetail;