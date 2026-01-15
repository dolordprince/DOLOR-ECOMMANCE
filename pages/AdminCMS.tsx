/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { AdminLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';
import { ContentPage } from '../types';
import { Edit, Trash2, Plus, Save } from 'lucide-react';

const AdminCMS: React.FC = () => {
  const [pages, setPages] = useState(backend.getAllPagesAdmin());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<ContentPage>>({});

  const startEdit = (page: ContentPage) => {
    setEditingId(page.id);
    setFormData({ ...page });
  };

  const startNew = () => {
    setEditingId('new');
    setFormData({ isPublished: true, title: '', slug: '', content: '' });
  };

  const handleSave = () => {
    if (formData.title && formData.slug) {
      backend.savePage(formData as ContentPage);
      setPages(backend.getAllPagesAdmin());
      setEditingId(null);
      setFormData({});
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this page?')) {
      backend.deletePage(id);
      setPages(backend.getAllPagesAdmin());
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Content Management</h1>
        <button onClick={startNew} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> New Page
        </button>
      </div>

      {editingId && (
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl mb-8">
          <h2 className="text-xl font-bold mb-6">Editor</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <input 
                  className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white" 
                  value={formData.title || ''} 
                  onChange={e => setFormData({...formData, title: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Slug (URL)</label>
                <input 
                  className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white" 
                  value={formData.slug || ''} 
                  onChange={e => setFormData({...formData, slug: e.target.value})} 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-1">Content (Markdown Supported)</label>
              <textarea 
                className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white font-mono text-sm" 
                rows={10}
                value={formData.content || ''}
                onChange={e => setFormData({...formData, content: e.target.value})} 
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 border-t border-gray-800 pt-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Meta Title (SEO)</label>
                <input 
                  className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white" 
                  value={formData.metaTitle || ''} 
                  onChange={e => setFormData({...formData, metaTitle: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Meta Description (SEO)</label>
                <input 
                  className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white" 
                  value={formData.metaDescription || ''} 
                  onChange={e => setFormData({...formData, metaDescription: e.target.value})} 
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
               <button onClick={() => setEditingId(null)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
               <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2">
                 <Save size={18} /> Save Changes
               </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-gray-400 text-sm uppercase">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map(page => (
              <tr key={page.id} className="border-b border-gray-800 last:border-0">
                <td className="p-4 font-bold">{page.title}</td>
                <td className="p-4 text-gray-400">/p/{page.slug}</td>
                <td className="p-4"><span className="text-green-500 text-xs uppercase font-bold">Published</span></td>
                <td className="p-4 text-right">
                  <button onClick={() => startEdit(page)} className="p-2 text-blue-400 hover:text-blue-300"><Edit size={18}/></button>
                  <button onClick={() => handleDelete(page.id)} className="p-2 text-red-400 hover:text-red-300"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminCMS;