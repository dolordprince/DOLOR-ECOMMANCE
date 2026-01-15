/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CustomerLayout } from '../components/Layout';
import { CartItem, Order, OrderStatus } from '../types';
import { backend } from '../services/mockBackend';
import { Trash2, CreditCard, Search, MapPin, Package, CheckCircle, ShoppingCart, Truck, Clock, AlertTriangle, FileText, Copy } from 'lucide-react';

export const Cart: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState<'cart' | 'checkout' | 'payment' | 'success'>('cart');
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('dolor_cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const removeItem = (id: string) => {
    const newCart = cart.filter(i => i.id !== id);
    setCart(newCart);
    localStorage.setItem('dolor_cart', JSON.stringify(newCart));
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleConfirmPayment = () => {
    const order = backend.createOrder(
      { name: formData.name, email: formData.email }, 
      cart, 
      total
    );
    setLastOrder(order);
    setCart([]);
    localStorage.removeItem('dolor_cart');
    setStep('success');
  };

  if (step === 'success' && lastOrder) {
    return (
      <CustomerLayout>
        <div className="container mx-auto px-4 py-20 text-center max-w-lg">
           <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-white" />
           </div>
           <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
           
           <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl mb-8 text-left">
              <div className="flex items-center gap-2 mb-4 text-blue-500 font-bold uppercase text-sm">
                 <FileText size={16} /> Invoice Generated
              </div>
              <p className="text-gray-400 mb-4 text-sm">
                An invoice has been sent to <strong>{lastOrder.customerEmail}</strong> and our admin team.
              </p>
              <div className="bg-black/50 p-4 rounded-lg border border-gray-800 flex items-start gap-3">
                 <Clock className="text-yellow-500 shrink-0 mt-1" size={18} />
                 <div>
                    <h4 className="font-bold text-white text-sm">Payment Verification Pending</h4>
                    <p className="text-xs text-gray-400 mt-1">
                       Your order status is currently <strong>Pending Verification</strong>. Once our admin confirms your transfer, your shipping tracking will activate immediately.
                    </p>
                 </div>
              </div>
           </div>
           
           <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 mb-8">
              <div className="text-sm text-gray-500 mb-1">Tracking Number</div>
              <div className="text-xl font-mono font-bold text-blue-500">{lastOrder.trackingNumber}</div>
           </div>

           <Link to="/tracking" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Track Status
           </Link>
        </div>
      </CustomerLayout>
    );
  }

  if (step === 'payment') {
    return (
        <CustomerLayout>
        <div className="container mx-auto px-4 py-12 max-w-2xl">
          <h1 className="text-3xl font-bold mb-8">Make Payment</h1>
          
          <div className="bg-blue-900/20 border border-blue-800 p-6 rounded-xl mb-8">
             <h2 className="text-xl font-bold text-blue-100 mb-4">Bank Transfer Details</h2>
             <p className="text-gray-400 mb-6">Please transfer the exact total amount to the account below to complete your order.</p>
             
             <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 space-y-4">
                <div className="flex justify-between items-center border-b border-gray-800 pb-4">
                   <span className="text-gray-500">Bank Name</span>
                   <span className="font-bold text-white text-lg">Opay</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-800 pb-4">
                   <span className="text-gray-500">Account Name</span>
                   <span className="font-bold text-white text-lg">David Prince</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="text-gray-500">Account Number</span>
                   <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-blue-500 text-2xl">8116457480</span>
                      <button className="text-gray-500 hover:text-white" title="Copy">
                         <Copy size={18} />
                      </button>
                   </div>
                </div>
             </div>

             <div className="mt-6 flex justify-between items-center">
                <span className="text-gray-400">Total Amount to Pay</span>
                <span className="text-2xl font-bold text-white">₦{total.toLocaleString()}</span>
             </div>
          </div>

          <div className="bg-yellow-900/10 border border-yellow-800/50 p-4 rounded-lg flex gap-3 mb-8">
             <AlertTriangle className="text-yellow-500 shrink-0" size={20} />
             <p className="text-sm text-yellow-200/70">
                After making the transfer, click the button below. Your order will be processed once we confirm receipt (approx. 10-30 mins).
             </p>
          </div>

          <button onClick={handleConfirmPayment} className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 text-lg">
             <CheckCircle size={24} /> I Have Made Payment
          </button>
          <button onClick={() => setStep('checkout')} className="w-full text-gray-500 hover:text-white py-4 mt-2">
             Back to Details
          </button>
        </div>
      </CustomerLayout>
    );
  }

  if (step === 'checkout') {
    return (
      <CustomerLayout>
        <div className="container mx-auto px-4 py-12 max-w-2xl">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>
          <form onSubmit={handleProceedToPayment} className="space-y-6">
             <div className="space-y-4">
               <div>
                  <label className="block text-sm font-medium mb-1 text-gray-400">Full Name</label>
                  <input required type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none" 
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1 text-gray-400">Email Address</label>
                  <input required type="email" className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1 text-gray-400">Shipping Address</label>
                  <textarea required className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows={3} />
               </div>
             </div>

             {/* Pre-Order Notice */}
             <div className="bg-yellow-900/20 border border-yellow-700/50 p-4 rounded-xl flex items-start gap-3">
                <AlertTriangle className="text-yellow-500 shrink-0 mt-1" size={18} />
                <div>
                   <h4 className="font-bold text-yellow-500 text-sm">Pre-Order Information</h4>
                   <p className="text-sm text-yellow-200/70 mt-1">
                      This is a pre-order website. By completing this purchase, you acknowledge that your products will be shipped within <strong>3 - 5 business days</strong>.
                   </p>
                </div>
             </div>

             <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
               <div className="flex justify-between mb-2">
                 <span className="text-gray-400">Subtotal</span>
                 <span>₦{total.toLocaleString()}</span>
               </div>
               <div className="flex justify-between font-bold text-xl pt-4 border-t border-gray-800">
                 <span>Total</span>
                 <span className="text-blue-500">₦{total.toLocaleString()}</span>
               </div>
             </div>

             <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2">
                Proceed to Payment
             </button>
             <button type="button" onClick={() => setStep('cart')} className="w-full text-gray-500 hover:text-white py-2">Back to Cart</button>
          </form>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
         <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
         {cart.length === 0 ? (
           <div className="text-center py-20 bg-gray-900 rounded-2xl border border-gray-800">
             <ShoppingCart size={48} className="mx-auto text-gray-600 mb-4" />
             <p className="text-gray-400">Your cart is empty.</p>
             <Link to="/catalog" className="text-blue-500 hover:underline mt-2 inline-block">Continue Shopping</Link>
           </div>
         ) : (
           <div className="grid md:grid-cols-3 gap-8">
             <div className="md:col-span-2 space-y-4">
               {cart.map(item => (
                 <div key={item.id} className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex items-center gap-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h3 className="font-bold">{item.name}</h3>
                      <div className="text-sm text-gray-400">₦{item.price.toLocaleString()} x {item.quantity}</div>
                    </div>
                    <div className="font-bold text-lg">₦{(item.price * item.quantity).toLocaleString()}</div>
                    <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-400 p-2">
                       <Trash2 size={18} />
                    </button>
                 </div>
               ))}
             </div>
             <div>
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl sticky top-24">
                   <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                   <div className="flex justify-between mb-4 text-gray-400">
                     <span>Total</span>
                     <span className="text-white font-bold">₦{total.toLocaleString()}</span>
                   </div>
                   <button onClick={() => setStep('checkout')} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold">
                     Proceed to Checkout
                   </button>
                </div>
             </div>
           </div>
         )}
      </div>
    </CustomerLayout>
  );
};

export const OrderTracking: React.FC = () => {
  const [trackId, setTrackId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const found = backend.getOrderByTracking(trackId);
    setOrder(found || null);
    setSearched(true);
  };

  const latestEvent = order?.trackingEvents[order.trackingEvents.length - 1];

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12">
         <h1 className="text-3xl font-bold mb-8 text-center">Track Your Order</h1>
         
         <form onSubmit={handleTrack} className="flex gap-2 mb-12 max-w-2xl mx-auto">
            <input 
              type="text" 
              placeholder="Enter Tracking Number (e.g., TRK-123456)" 
              className="flex-1 bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none"
              value={trackId}
              onChange={e => setTrackId(e.target.value)}
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg font-bold">
               <Search size={20} />
            </button>
         </form>

         {searched && !order && (
            <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg border border-red-900 max-w-2xl mx-auto">
              Order not found. Please check your tracking number.
            </div>
         )}

         {order && latestEvent && (
           <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto animate-fade-in">
              <div className="space-y-6">
                 <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <div className="text-sm text-gray-500">Order ID</div>
                            <div className="font-mono text-xl">{order.id}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-gray-500">Current Status</div>
                            <div className={`font-bold uppercase flex items-center gap-2 justify-end ${order.status === OrderStatus.PENDING_VERIFICATION ? 'text-yellow-500' : 'text-blue-500'}`}>
                                <Truck size={18} /> {order.status}
                            </div>
                        </div>
                    </div>
                    
                    {/* Live Map Embed - Hide if Pending Verification */}
                    {order.status !== OrderStatus.PENDING_VERIFICATION ? (
                        <div className="w-full h-80 rounded-lg overflow-hidden border border-gray-700 relative group">
                            <iframe 
                                width="100%" 
                                height="100%" 
                                frameBorder="0" 
                                scrolling="no" 
                                src={`https://maps.google.com/maps?q=${encodeURIComponent(latestEvent.location + ', Nigeria')}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                                className="filter grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100"
                            ></iframe>
                            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur text-white text-xs px-3 py-1 rounded-full border border-gray-700 flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            Live Location: {latestEvent.location}
                            </div>
                        </div>
                    ) : (
                        <div className="w-full h-80 rounded-lg border border-gray-700 bg-gray-800 flex flex-col items-center justify-center p-6 text-center">
                            <Clock size={48} className="text-yellow-500 mb-4 animate-pulse" />
                            <h3 className="font-bold text-white mb-2">Awaiting Verification</h3>
                            <p className="text-gray-400 text-sm">
                                We are currently verifying your Opay transfer. 
                                <br/>Map tracking will unlock automatically once verified.
                            </p>
                        </div>
                    )}
                 </div>

                 <div className="bg-blue-900/20 border border-blue-800/50 p-6 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-blue-600 rounded-full text-white">
                        <Package size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-white">Estimated Delivery</h4>
                        <p className="text-blue-200 text-sm">Arriving within 3-5 days after verification.</p>
                    </div>
                 </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl h-fit">
                 <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                    <MapPin size={20} className="text-blue-500" /> Shipment Updates
                 </h3>
                 <div className="space-y-8 pl-4 border-l-2 border-gray-800">
                    {order.trackingEvents.slice().reverse().map((evt, i) => (
                      <div key={i} className="relative pl-8">
                         <div className={`absolute -left-[25px] top-0 w-4 h-4 rounded-full border-4 border-black ${i === 0 ? 'bg-blue-500 animate-pulse' : 'bg-gray-700'}`}></div>
                         <div className="text-xs text-gray-500 mb-1">{new Date(evt.date).toLocaleString()}</div>
                         <h4 className={`font-bold ${i === 0 ? 'text-white' : 'text-gray-400'}`}>{evt.status}</h4>
                         <div className="text-sm text-gray-400 flex items-center gap-2 mt-1">
                            <MapPin size={12} /> {evt.location}
                         </div>
                         <p className="text-gray-500 text-sm mt-2">{evt.description}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
         )}
      </div>
    </CustomerLayout>
  );
};