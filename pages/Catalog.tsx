/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CustomerLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';
import { CATEGORIES } from '../constants';
import { Filter } from 'lucide-react';

const Catalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const products = backend.getProducts();

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'ALL') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <CustomerLayout>
      <div className="bg-gray-900 py-12 border-b border-gray-800">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Product Catalog</h1>
            <p className="text-gray-400">Browse our range of enterprise-grade electronics.</p>
         </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full md:w-64 space-y-8">
           <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
              <div className="flex items-center gap-2 mb-4 text-white font-bold">
                 <Filter size={18} /> Filters
              </div>
              <div className="space-y-2">
                 <button 
                   onClick={() => setSelectedCategory('ALL')}
                   className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedCategory === 'ALL' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                 >
                   All Products
                 </button>
                 {CATEGORIES.map(cat => (
                   <button 
                     key={cat.id}
                     onClick={() => setSelectedCategory(cat.id)}
                     className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedCategory === cat.id ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                   >
                     {cat.label}
                   </button>
                 ))}
              </div>
           </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <Link key={product.id} to={`/product/${product.id}`} className="group block bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all">
                   <div className="aspect-square bg-gray-800 relative">
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   </div>
                   <div className="p-5">
                      <div className="text-xs text-gray-500 mb-1">{product.category}</div>
                      <h3 className="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">{product.name}</h3>
                      <div className="flex items-center justify-between mt-4">
                         <span className="text-xl font-bold text-white">₦{product.price.toLocaleString()}</span>
                         <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">In Stock</span>
                      </div>
                   </div>
                </Link>
              ))}
           </div>
           {filteredProducts.length === 0 && (
             <div className="text-center py-20 text-gray-500">
               No products found in this category.
             </div>
           )}
        </div>
      </div>
    </CustomerLayout>
  );
};

export default Catalog;