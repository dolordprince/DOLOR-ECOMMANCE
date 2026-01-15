/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import { Cart, OrderTracking } from './pages/Cart';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminCMS from './pages/AdminCMS';
import GeneralPage from './pages/GeneralPage';

const App = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Customer Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/tracking" element={<OrderTracking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/p/:slug" element={<GeneralPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/cms" element={<AdminCMS />} />
        <Route path="/admin/orders" element={<AdminDashboard />} />
      </Routes>
    </HashRouter>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);