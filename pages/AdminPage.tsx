import React, { useState } from 'react';
import { useModels } from '../context/ModelContext';
import { Model } from '../types';
import { Plus, Edit2, Trash2, X, Upload, Save, Lock } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { models, addModel, updateModel, deleteModel } = useModels();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentModel, setCurrentModel] = useState<Partial<Model>>({});

  // Mock Authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password! (Try: admin123)');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentModel(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic Validation
    if (!currentModel.title || !currentModel.imageUrl) {
      alert("Title and Image are required!");
      return;
    }

    const modelToSave: Model = {
      id: currentModel.id || Date.now().toString(),
      title: currentModel.title || '',
      description: currentModel.description || '',
      imageUrl: currentModel.imageUrl || '',
      fileSize: currentModel.fileSize || 'Unknown',
      author: currentModel.author || 'Admin',
      dateAdded: currentModel.dateAdded || new Date().toISOString().split('T')[0],
      category: (currentModel.category as any) || 'Architectural'
    };

    if (currentModel.id) {
      updateModel(currentModel.id, modelToSave);
    } else {
      addModel(modelToSave);
    }
    
    closeModal();
  };

  const openModal = (model?: Model) => {
    if (model) {
      setCurrentModel(model);
    } else {
      setCurrentModel({
        category: 'Architectural',
        fileSize: '50 MB',
        dateAdded: new Date().toISOString().split('T')[0]
      });
    }
    setIsEditing(true);
  };

  const closeModal = () => {
    setIsEditing(false);
    setCurrentModel({});
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this model?")) {
      deleteModel(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-brand-orange/10 rounded-full text-brand-orange">
              <Lock size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Admin Access</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (admin123)"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
            />
            <button
              type="submit"
              className="w-full bg-brand-orange text-white font-semibold py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Manage Models</h1>
          <button
            onClick={() => openModal()}
            className="bg-brand-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors"
          >
            <Plus size={20} />
            Add New Model
          </button>
        </div>

        {/* Models List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                  <th className="p-4">Image</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Author</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model) => (
                  <tr key={model.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-4">
                      <img src={model.imageUrl} alt="" className="w-16 h-12 object-cover rounded-md" />
                    </td>
                    <td className="p-4 font-medium text-slate-800">{model.title}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-slate-100 text-xs rounded-full text-slate-600">
                        {model.category}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{model.author}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => openModal(model)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(model.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit/Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">
                {currentModel.id ? 'Edit Model' : 'Add New Model'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-6">
              {/* Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Model Image</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-brand-orange transition-colors">
                  {currentModel.imageUrl ? (
                    <div className="relative">
                      <img src={currentModel.imageUrl} alt="Preview" className="h-48 w-full object-cover rounded-lg mx-auto" />
                      <button 
                         type="button"
                         onClick={() => setCurrentModel(prev => ({ ...prev, imageUrl: '' }))}
                         className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center gap-2">
                      <Upload size={32} className="text-gray-400" />
                      <span className="text-sm text-gray-500">Click to upload image</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={currentModel.title || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={currentModel.category || 'Architectural'}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  >
                    <option value="Architectural">Architectural</option>
                    <option value="Structural">Structural</option>
                    <option value="Interior">Interior</option>
                    <option value="Landscape">Landscape</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                  <input
                    type="text"
                    value={currentModel.author || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, author: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">File Size</label>
                  <input
                    type="text"
                    value={currentModel.fileSize || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, fileSize: e.target.value }))}
                    placeholder="e.g. 120 MB"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  rows={4}
                  value={currentModel.description || ''}
                  onChange={(e) => setCurrentModel(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                />
              </div>

               {/* Simulated File Upload */}
               <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 text-sm mb-1">File Attachment (Simulation)</h4>
                  <p className="text-xs text-yellow-700 mb-2">
                    Since this is a demo without a backend server, we cannot physically host large ZIP files. 
                    Clicking "Upload" below will simulate attaching a file.
                  </p>
                  <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer w-fit">
                    <Upload size={16} />
                    <span>Upload ZIP Model</span>
                    <input type="file" className="hidden" onChange={() => alert('File "attached" (Metadata updated only for demo)')} />
                  </label>
               </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-brand-orange text-white rounded-lg font-medium hover:bg-orange-600 flex items-center gap-2"
                >
                  <Save size={18} />
                  Save Model
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
