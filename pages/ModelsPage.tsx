import React, { useState, useEffect } from 'react';
import { ModelList } from '../components/ModelList';
import { Search, Filter } from 'lucide-react';
import { useModels } from '../context/ModelContext';

export const ModelsPage: React.FC = () => {
  const { models } = useModels();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtered, setFiltered] = useState(models);

  useEffect(() => {
    const results = models.filter(model => 
      model.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      model.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(results);
  }, [searchTerm, models]);

  return (
    <div className="pt-24 min-h-screen bg-slate-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Repositório de Modelos</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Navegue, filtre e baixe ativos 3D. Todos os arquivos são fornecidos no formato .blend ou .obj dentro de arquivos ZIP padrão.
          </p>
        </div>
      </div>

      {/* Search/Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col md:flex-row gap-4 items-center border border-slate-100">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar modelos (ex: 'Biblioteca', 'Interiores')..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">
               <Filter size={18} />
               Filtrar
             </button>
             <div className="h-full w-px bg-slate-200 mx-2 hidden md:block"></div>
             <span className="text-sm text-slate-400 hidden md:flex items-center">
                Mostrando {filtered.length} itens
             </span>
          </div>
        </div>
      </div>

      <ModelList 
        title="Todos os Modelos" 
        subtitle="" 
        filteredModels={filtered}
      />
    </div>
  );
};