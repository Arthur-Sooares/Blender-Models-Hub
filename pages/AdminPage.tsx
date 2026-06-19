import React, { useState, useEffect } from 'react';
import { useModels } from '../context/ModelContext';
import { useAuth } from '../context/AuthContext';
import { Model } from '../types';
import { Plus, Edit2, Trash2, X, Upload, Save, Lock, Database, User as UserIcon, FileCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminPage: React.FC = () => {
  const { models, addModel, updateModel, deleteModel } = useModels();
  const { user, usersDB, deleteUser } = useAuth(); // Accessing the "Database"
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<'models' | 'users'>('models');
  const [isEditing, setIsEditing] = useState(false);
  const [currentModel, setCurrentModel] = useState<Partial<Model>>({});
  const [fileError, setFileError] = useState('');

  // Protect Route
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Robust File Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    
    if (!file) return;

    // Check file extension
    if (!file.name.match(/\.(zip|rar|7z|blend|obj|fbx)$/i)) {
      setFileError('Erro: Formato desconhecido. Por favor, envie arquivos .zip, .rar ou .blend.');
      alert('Arquivo inválido: Por favor, envie apenas arquivos comprimidos (.zip) ou modelos 3D.');
      return;
    }

    // "Reading" the file (Simulated)
    try {
       // In a real app with a backend, we would use FormData to send 'file' to the server.
       // Since this is client-side only, we just read metadata to auto-fill the form.
       
       // Calculate size in MB
       const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
       
       setCurrentModel(prev => ({
         ...prev,
         fileSize: `${sizeMB} MB`,
         // Auto-generate title from filename if empty
         title: prev.title || file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " ")
       }));

    } catch (err) {
      console.error(err);
      setFileError('O arquivo está corrompido ou não pode ser lido pelo navegador.');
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
    
    if (!currentModel.title || !currentModel.imageUrl) {
      alert("Título e Imagem são obrigatórios!");
      return;
    }

    const modelToSave: Model = {
      id: currentModel.id || Date.now().toString(),
      title: currentModel.title || '',
      description: currentModel.description || '',
      imageUrl: currentModel.imageUrl || '',
      fileSize: currentModel.fileSize || 'Desconhecido',
      author: currentModel.author || user?.name || 'Admin',
      dateAdded: currentModel.dateAdded || new Date().toISOString().split('T')[0],
      category: (currentModel.category as any) || 'Arquitetônico'
    };

    if (currentModel.id) {
      updateModel(currentModel.id, modelToSave);
    } else {
      addModel(modelToSave);
    }
    
    closeModal();
  };

  const openModal = (model?: Model) => {
    setFileError('');
    if (model) {
      setCurrentModel(model);
    } else {
      setCurrentModel({
        category: 'Arquitetônico',
        fileSize: '',
        dateAdded: new Date().toISOString().split('T')[0]
      });
    }
    setIsEditing(true);
  };

  const closeModal = () => {
    setIsEditing(false);
    setCurrentModel({});
    setFileError('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir este modelo?")) {
      deleteModel(id);
    }
  };

  if (!user) return null; // Prevent flash

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Painel Administrativo</h1>
            <p className="text-slate-500">Bem-vindo, {user.name}</p>
          </div>
          
          <div className="flex gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
             <button 
               onClick={() => setActiveTab('models')}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'models' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-gray-50'}`}
             >
               Modelos 3D
             </button>
             <button 
               onClick={() => setActiveTab('users')}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'users' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-gray-50'}`}
             >
               <Database size={16} />
               Banco de Dados (Usuários)
             </button>
          </div>
        </div>

        {/* CONTENT AREA */}
        {activeTab === 'models' ? (
          <>
            <div className="flex justify-end mb-6">
               <button
                onClick={() => openModal()}
                className="bg-brand-orange text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-sm"
              >
                <Plus size={20} />
                Adicionar Novo Modelo
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                      <th className="p-4">Imagem</th>
                      <th className="p-4">Título</th>
                      <th className="p-4">Categoria</th>
                      <th className="p-4">Tamanho</th>
                      <th className="p-4">Autor</th>
                      <th className="p-4">Ações</th>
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
                        <td className="p-4 text-sm text-gray-500">{model.fileSize}</td>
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
          </>
        ) : (
          /* USERS DATABASE VIEW */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in fade-in">
             <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                   <Database size={20} className="text-brand-blue"/>
                   Tabela de Usuários Registrados
                </h3>
                <p className="text-sm text-slate-500">Visualização do banco de dados simulado (LocalStorage)</p>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                      <th className="p-4">ID</th>
                      <th className="p-4">Nome</th>
                      <th className="p-4">Email (Login)</th>
                      <th className="p-4">Senha (Hash)</th>
                      <th className="p-4">Função</th>
                      <th className="p-4">Data Registro</th>
                      <th className="p-4">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                     {usersDB.map((u) => (
                        <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                           <td className="p-4 text-xs font-mono text-gray-400">{u.id}</td>
                           <td className="p-4 flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange text-xs font-bold">
                                 {u.name.charAt(0)}
                              </div>
                              <span className="font-medium text-slate-700">{u.name}</span>
                           </td>
                           <td className="p-4 text-sm text-blue-600">{u.email}</td>
                           <td className="p-4 text-xs font-mono text-slate-400">•••••••</td>
                           <td className="p-4">
                              <span className={`px-2 py-1 text-xs rounded-full ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                                 {u.role}
                              </span>
                           </td>
                           <td className="p-4 text-sm text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                           <td className="p-4">
                              {u.role !== 'admin' && (
                                 <button onClick={() => deleteUser(u.id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                                    <Trash2 size={16} />
                                 </button>
                              )}
                           </td>
                        </tr>
                     ))}
                  </tbody>
                </table>
             </div>
          </div>
        )}
      </div>

      {/* Edit/Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">
                {currentModel.id ? 'Editar Modelo' : 'Adicionar Novo Modelo'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-6">
              {/* Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Imagem de Capa (Render)</label>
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
                      <span className="text-sm text-gray-500">Clique para enviar imagem JPG/PNG</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

               {/* REAL FILE INPUT HANDLER */}
               <div className={`p-4 rounded-lg border ${fileError ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'}`}>
                  <h4 className="font-semibold text-slate-800 text-sm mb-1 flex items-center gap-2">
                     <FileCheck size={16} />
                     Arquivo do Modelo (.zip, .blend)
                  </h4>
                  <p className="text-xs text-slate-600 mb-3">
                    Selecione o arquivo .zip ou .blend do seu computador. O sistema lerá o nome e o tamanho automaticamente.
                  </p>
                  
                  <input 
                    type="file" 
                    onChange={handleFileUpload}
                    className="block w-full text-sm text-slate-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-brand-blue file:text-white
                      hover:file:bg-blue-700
                    "
                  />
                  
                  {fileError && (
                     <p className="text-red-600 text-xs mt-2 font-medium">
                        {fileError}
                     </p>
                  )}
                  {currentModel.fileSize && !fileError && (
                     <p className="text-green-700 text-xs mt-2 font-medium">
                        Arquivo detectado: {currentModel.fileSize}
                     </p>
                  )}
               </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                  <input
                    type="text"
                    required
                    value={currentModel.title || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                  <select
                    value={currentModel.category || 'Arquitetônico'}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  >
                    <option value="Arquitetônico">Arquitetônico</option>
                    <option value="Estrutural">Estrutural</option>
                    <option value="Interiores">Interiores</option>
                    <option value="Paisagismo">Paisagismo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Autor</label>
                  <input
                    type="text"
                    value={currentModel.author || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, author: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                  />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tamanho (Detectado ou Manual)</label>
                  <input
                    type="text"
                    value={currentModel.fileSize || ''}
                    onChange={(e) => setCurrentModel(prev => ({ ...prev, fileSize: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea
                  rows={4}
                  value={currentModel.description || ''}
                  onChange={(e) => setCurrentModel(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-brand-orange text-white rounded-lg font-medium hover:bg-orange-600 flex items-center gap-2"
                >
                  <Save size={18} />
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
