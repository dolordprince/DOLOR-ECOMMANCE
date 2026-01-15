/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { AdminLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';
import { CATEGORIES } from '../constants';
import { generateProductContent, generateImage } from '../services/geminiService';
import { Sparkles, Plus, Image as ImageIcon, Loader2, Trash2, Edit, AlertCircle, RefreshCw } from 'lucide-react';
import { Product } from '../types';

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState(backend.getProducts());
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: undefined,
    features: [],
    specs: {},
    imageUrl: ''
  });
  
  // AI States
  const [aiLoadingText, setAiLoadingText] = useState(false);
  const [aiLoadingImage, setAiLoadingImage] = useState(false);
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [imageError, setImageError] = useState<string | null>(null);

  const handleAiTextGen = async () => {
    if (!formData.name || !formData.category) {
      alert("Please enter a base name and select a category first.");
      return;
    }
    setAiLoadingText(true);
    const result = await generateProductContent(formData.name, formData.category);
    if (result) {
      setFormData(prev => ({
        ...prev,
        name: result.title || prev.name,
        description: result.description || prev.description,
        price: result.price || prev.price,
        features: result.features || prev.features
      }));
    }
    setAiLoadingText(false);
  };

  const handleAiImageGen = async () => {
    if (!formData.name) {
      alert("Please enter a name for the prompt.");
      return;
    }
    setImageError(null);
    setAiLoadingImage(true);
    
    const win = window as any;

    try {
        // Initial Attempt
        const base64 = await generateImage(formData.name, imageSize);
        if (base64) {
            setFormData(prev => ({ ...prev, imageUrl: base64 }));
        }
    } catch(e: any) {
        console.error("Image Gen Error:", e);
        
        // Detect Permission/Availability Errors
        const isPermissionError = e.status === 403 || (e.message && e.message.includes('403'));
        const isNotFoundError = e.status === 404 || (e.message && e.message.includes('not found'));
        
        if (isPermissionError || isNotFoundError) {
            // Prompt User to Select Key
             if (win.aistudio && typeof win.aistudio.openSelectKey === 'function') {
                 try {
                     await win.aistudio.openSelectKey();
                     // Retry Attempt
                     const retryBase64 = await generateImage(formData.name, imageSize);
                     if (retryBase64) {
                        setFormData(prev => ({ ...prev, imageUrl: retryBase64 }));
                        setImageError(null);
                     }
                 } catch (retryError: any) {
                     setImageError("API Key Rejected. Please try a different paid project key.");
                 }
             } else {
                 setImageError("Permission denied. API Key selection not available.");
             }
        } else {
            setImageError(e.message || "Failed to generate image");
        }
    }
    setAiLoadingImage(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.price && formData.category && formData.imageUrl) {
        backend.addProduct({
            name: formData.name,
            description: formData.description || '',
            price: Number(formData.price),
            category: formData.category as any,
            imageUrl: formData.imageUrl,
            stock: 100,
            rating: 5,
            features: formData.features || [],
            specs: formData.specs || {}
        });
        setProducts(backend.getProducts());
        setIsAdding(false);
        setFormData({});
    }
  };

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this product?')) {
      backend.deleteProduct(id);
      setProducts(backend.getProducts());
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
           {isAdding ? 'Cancel' : <><Plus size={20} /> Add Product</>}
        </button>
      </div>

      {isAdding && (
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl mb-8 animate-fade-in">
           <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Sparkles className="text-blue-500" /> AI-Powered Product Creator
           </h2>
           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                 {/* Left: Details */}
                 <div className="space-y-4">
                    <div>
                       <label className="block text-sm text-gray-400 mb-1">Base Name / Concept</label>
                       <input 
                         type="text" 
                         value={formData.name || ''} 
                         onChange={e => setFormData({...formData, name: e.target.value})}
                         className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                         placeholder="e.g., Solar Charger X1"
                       />
                    </div>
                    <div>
                       <label className="block text-sm text-gray-400 mb-1">Category</label>
                       <select 
                         value={formData.category || ''}
                         onChange={e => setFormData({...formData, category: e.target.value as any})}
                         className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                       >
                          <option value="">Select Category</option>
                          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                       </select>
                    </div>
                    
                    <button 
                       type="button" 
                       onClick={handleAiTextGen}
                       disabled={aiLoadingText}
                       className="w-full bg-purple-600/20 text-purple-400 border border-purple-500/50 py-2 rounded hover:bg-purple-600/30 flex items-center justify-center gap-2"
                    >
                       {aiLoadingText ? <Loader2 className="animate-spin" /> : <Sparkles size={16} />} Auto-Fill Details (AI)
                    </button>

                    <div>
                       <label className="block text-sm text-gray-400 mb-1">Description</label>
                       <textarea 
                         value={formData.description || ''} 
                         onChange={e => setFormData({...formData, description: e.target.value})}
                         className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                         rows={3}
                       />
                    </div>
                    <div>
                       <label className="block text-sm text-gray-400 mb-1">Price (₦)</label>
                       <input 
                         type="number" 
                         value={formData.price || 0} 
                         onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                         className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                       />
                    </div>
                 </div>

                 {/* Right: Image */}
                 <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-700 rounded-xl h-64 flex items-center justify-center bg-gray-800/50 overflow-hidden relative group">
                       {formData.imageUrl ? (
                          <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                       ) : (
                          <div className="text-center text-gray-500">
                             <ImageIcon className="mx-auto mb-2" size={32} />
                             <p>Image Preview</p>
                          </div>
                       )}
                       
                       {/* Loading Overlay */}
                       {aiLoadingImage && (
                          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10">
                             <Loader2 className="animate-spin text-blue-500 mb-2" size={40} />
                             <p className="text-blue-400 text-sm animate-pulse">Generating...</p>
                          </div>
                       )}
                    </div>
                    
                    {imageError && (
                        <div className="bg-red-900/50 border border-red-800 p-3 rounded text-sm text-red-200 flex items-start gap-2">
                            <AlertCircle size={16} className="mt-0.5 shrink-0" /> 
                            <div>
                                <div className="font-bold">Generation Failed</div>
                                <div>{imageError}</div>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-2">
                       <select 
                         value={imageSize}
                         onChange={e => setImageSize(e.target.value as any)}
                         className="bg-gray-800 border border-gray-700 rounded p-2 text-white text-sm"
                       >
                          <option value="1K">1K (Standard)</option>
                          <option value="2K">2K (High Res)</option>
                          <option value="4K">4K (Ultra)</option>
                       </select>
                       <button 
                         type="button" 
                         onClick={handleAiImageGen}
                         disabled={aiLoadingImage}
                         className="flex-1 bg-green-600/20 text-green-400 border border-green-500/50 py-2 rounded hover:bg-green-600/30 flex items-center justify-center gap-2"
                       >
                          {aiLoadingImage ? 'Generating...' : <><Sparkles size={16} /> Generate Image</>}
                       </button>
                    </div>
                    <p className="text-xs text-gray-500">
                       Using Gemini 2.5 Flash / 3 Pro. If generation fails, you will be prompted to select a valid API Key.
                    </p>
                 </div>
              </div>
              <div className="border-t border-gray-800 pt-6">
                 <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold w-full md:w-auto">
                    Save Product
                 </button>
              </div>
           </form>
        </div>
      )}

      {/* Product List */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
         <table className="w-full text-left border-collapse">
            <thead>
               <tr className="bg-gray-800 text-gray-400 text-sm uppercase">
                  <th className="p-4">Image</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
               </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition-colors">
                  <td className="p-4">
                    <img src={product.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
                  </td>
                  <td className="p-4 font-medium text-white">{product.name}</td>
                  <td className="p-4 text-sm text-gray-400">{product.category}</td>
                  <td className="p-4 font-mono">₦{product.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${product.stock < 20 ? 'bg-red-900/50 text-red-400' : 'bg-green-900/50 text-green-400'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors" 
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No products found. Add one above.
                  </td>
                </tr>
              )}
            </tbody>
         </table>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;