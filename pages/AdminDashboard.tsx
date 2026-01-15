/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { AdminLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';
import { TrendingUp, Users, ShoppingBag, DollarSign, CheckCircle } from 'lucide-react';
import { OrderStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState(backend.getOrders());
  const products = backend.getProducts();
  
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrders = orders.length;
  const avgOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const handleVerifyPayment = (orderId: string) => {
    if(confirm('Confirm that you have received the Opay transfer? This will unlock tracking for the customer.')) {
        backend.verifyPayment(orderId);
        setOrders([...backend.getOrders()]); // Refresh list
    }
  };

  const StatCard = ({ label, value, icon: Icon, color }: any) => (
    <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
       <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
             <Icon size={24} className={color.replace('bg-', 'text-')} />
          </div>
          <span className="text-green-500 text-sm font-bold flex items-center gap-1">
             <TrendingUp size={14} /> +12%
          </span>
       </div>
       <div className="text-2xl font-bold mb-1">{value}</div>
       <div className="text-sm text-gray-500">{label}</div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, Admin.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
         <StatCard label="Total Revenue" value={`₦${totalRevenue.toLocaleString()}`} icon={DollarSign} color="text-green-500" />
         <StatCard label="Total Orders" value={totalOrders} icon={ShoppingBag} color="text-blue-500" />
         <StatCard label="Avg. Order Value" value={`₦${avgOrder.toLocaleString()}`} icon={TrendingUp} color="text-purple-500" />
         <StatCard label="Total Products" value={products.length} icon={Users} color="text-yellow-500" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="font-bold mb-4">Recent Orders</h3>
            <div className="space-y-4">
               {orders.slice(0, 10).map(order => (
                 <div key={order.id} className="flex items-center justify-between border-b border-gray-800 pb-4 last:border-0 last:pb-0">
                    <div>
                       <div className="font-medium text-white">{order.customerName}</div>
                       <div className="text-xs text-gray-500">{order.id}</div>
                    </div>
                    <div className="text-right">
                       <div className="font-bold mb-1">₦{order.total.toLocaleString()}</div>
                       <div className={`text-xs font-bold px-2 py-1 rounded inline-block ${order.status === OrderStatus.PENDING_VERIFICATION ? 'bg-yellow-900/50 text-yellow-500' : 'bg-blue-900/50 text-blue-500'}`}>
                           {order.status}
                       </div>
                       
                       {/* Verify Button for Pending Orders */}
                       {order.status === OrderStatus.PENDING_VERIFICATION && (
                           <div className="mt-2">
                               <button 
                                 onClick={() => handleVerifyPayment(order.id)}
                                 className="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded flex items-center gap-1 ml-auto transition-colors"
                               >
                                   <CheckCircle size={10} /> Confirm Payment
                               </button>
                           </div>
                       )}
                    </div>
                 </div>
               ))}
               {orders.length === 0 && <div className="text-gray-500 text-sm">No orders yet.</div>}
            </div>
         </div>
         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="font-bold mb-4">Inventory Alert</h3>
            <div className="space-y-4">
               {products.filter(p => p.stock < 20).map(p => (
                 <div key={p.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <img src={p.imageUrl} alt="" className="w-10 h-10 rounded object-cover" />
                       <div className="font-medium text-sm">{p.name}</div>
                    </div>
                    <div className="text-red-500 font-bold text-sm">{p.stock} Left</div>
                 </div>
               ))}
               {products.filter(p => p.stock < 20).length === 0 && (
                 <div className="text-green-500 text-sm">Inventory levels are healthy.</div>
               )}
            </div>
         </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;