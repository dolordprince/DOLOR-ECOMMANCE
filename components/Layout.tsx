/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Package, User, Menu, Phone, ShieldCheck, FileText, Mail, Info, Mic } from 'lucide-react';
import { APP_NAME } from '../constants';
import ChatBot from './ChatBot';
import VoiceAgent from './VoiceAgent';

export const CustomerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-blue-500' : 'text-gray-300 hover:text-white';

  return (
    <div className="min-h-screen flex flex-col bg-black text-gray-100">
      {/* Pre-Order Banner */}
      <div className="bg-blue-900/80 text-blue-100 text-xs font-bold text-center py-2 px-4 border-b border-blue-800 flex items-center justify-center gap-2">
        <Info size={14} />
        <span>PRE-ORDER NOTICE: All orders are shipped within 3 - 5 business days.</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-black/90 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
            DOLOR<span className="text-blue-500">.TECH</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/catalog" className={isActive('/catalog')}>Catalog</Link>
            <Link to="/tracking" className={isActive('/tracking')}>Track Order</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            <Link to="/p/about" className={isActive('/p/about')}>About</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
             <Link to="/cart" className="relative p-2 text-gray-300 hover:text-white">
                <ShoppingCart size={20} />
             </Link>
             <Link to="/admin" className="p-2 text-gray-300 hover:text-white">
                <User size={20} />
             </Link>
             <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
               <Menu size={24} />
             </button>
          </div>
        </div>
        
        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-900 border-b border-gray-800 p-4 flex flex-col gap-4">
             <Link to="/" className={isActive('/')}>Home</Link>
             <Link to="/catalog" className={isActive('/catalog')}>Catalog</Link>
             <Link to="/tracking" className={isActive('/tracking')}>Track Order</Link>
             <Link to="/contact" className={isActive('/contact')}>Contact</Link>
             <Link to="/p/about" className={isActive('/p/about')}>About</Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 pt-12 pb-8">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 mb-8">
           <div>
              <h3 className="font-bold text-lg mb-4">Dolor Tech</h3>
              <p className="text-gray-400 text-sm">Enterprise-grade energy and mobile solutions for the modern world.</p>
           </div>
           <div>
             <h4 className="font-bold mb-4">Shop</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><Link to="/catalog">All Products</Link></li>
               <li><Link to="/catalog">Solar Systems</Link></li>
               <li><Link to="/catalog">Inverters</Link></li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold mb-4">Support</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><Link to="/tracking">Track Order</Link></li>
               <li><Link to="/p/shipping">Shipping Policy</Link></li>
               <li><Link to="/p/faq">FAQ</Link></li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold mb-4">Contact</h4>
             <ul className="space-y-2 text-sm text-gray-400 mb-4">
                <li><Link to="/contact" className="hover:text-blue-400 flex items-center gap-2"><Mail size={14}/> Contact Us</Link></li>
             </ul>
             <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Phone size={16} /> +1 (555) 000-0000
             </div>
             <div className="flex items-center gap-2 text-gray-400 text-sm">
                <ShieldCheck size={16} /> Enterprise Certified
             </div>
           </div>
        </div>
        <div className="text-center text-gray-600 text-xs border-t border-gray-800 pt-8">
           © 2025 Dolor Tech. All rights reserved.
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 items-end">
         {/* Voice Agent Trigger */}
         <button 
            onClick={() => setIsVoiceOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
            title="Speak to AI Agent"
         >
            <Mic size={24} />
         </button>
         
         {/* ChatBot (Self-contained) */}
         <ChatBot />
      </div>

      {/* Global Voice Agent Modal */}
      <VoiceAgent isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
    </div>
  );
};

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white';

  return (
    <div className="min-h-screen flex bg-black text-gray-100">
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col fixed h-full">
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
          <span className="font-bold text-xl tracking-tighter">DOLOR<span className="text-blue-500"> ADMIN</span></span>
        </div>
        <nav className="p-4 space-y-2 flex-1">
          <Link to="/admin/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive('/admin/dashboard')}`}>
             <ShieldCheck size={18} /> Dashboard
          </Link>
          <Link to="/admin/products" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive('/admin/products')}`}>
             <Package size={18} /> Products
          </Link>
          <Link to="/admin/orders" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive('/admin/orders')}`}>
             <ShoppingCart size={18} /> Orders
          </Link>
          <Link to="/admin/cms" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive('/admin/cms')}`}>
             <FileText size={18} /> Content (CMS)
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800">
           <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm">
              View Store
           </Link>
        </div>
      </aside>
      <main className="ml-64 flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};