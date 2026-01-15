/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Smartphone, Battery, Sun } from 'lucide-react';
import { CustomerLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';

const Home: React.FC = () => {
  const featuredProducts = backend.getProducts().slice(0, 3);

  return (
    <CustomerLayout>
      {/* Hero */}
      <section className="relative h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <img 
          src="https://picsum.photos/1920/1080?random=10" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
              Power Your <br /><span className="text-blue-500">Digital Life.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 font-light">
              Enterprise-grade electronics and solar energy solutions designed for reliability and performance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/catalog" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all">
                Shop Now <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { icon: Sun, label: 'Solar Systems', color: 'text-yellow-500' },
               { icon: Battery, label: 'Inverters', color: 'text-green-500' },
               { icon: Smartphone, label: 'Smartphones', color: 'text-blue-500' },
               { icon: Zap, label: 'Accessories', color: 'text-purple-500' },
             ].map((cat, i) => (
               <div key={i} className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-gray-600 transition-colors cursor-pointer group">
                  <cat.icon size={48} className={`mb-4 ${cat.color} group-hover:scale-110 transition-transform`} />
                  <span className="font-medium text-lg text-gray-200">{cat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-black">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Featured Solutions</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProducts.map(product => (
                <div key={product.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden group">
                   <div className="h-64 overflow-hidden relative">
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">NEW</div>
                   </div>
                   <div className="p-6">
                      <div className="text-xs text-blue-400 font-bold mb-2 uppercase tracking-wide">{product.category}</div>
                      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                         <span className="text-2xl font-bold">₦{product.price.toLocaleString()}</span>
                         <Link to={`/product/${product.id}`} className="text-blue-500 hover:text-white font-medium text-sm">View Details &rarr;</Link>
                      </div>
                   </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Trust */}
      <section className="py-20 bg-gray-950 border-t border-gray-900">
         <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 text-center">
            <div>
               <div className="text-4xl font-bold text-blue-500 mb-2">24/7</div>
               <div className="text-gray-400">AI Support</div>
            </div>
            <div>
               <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
               <div className="text-gray-400">Secure Checkout</div>
            </div>
            <div>
               <div className="text-4xl font-bold text-blue-500 mb-2">3 Year</div>
               <div className="text-gray-400">Warranty Included</div>
            </div>
         </div>
      </section>
    </CustomerLayout>
  );
};

export default Home;