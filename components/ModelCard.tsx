import React from 'react';
import { Download, FileBox, User, Calendar } from 'lucide-react';
import { Model } from '../types';

interface ModelCardProps {
  model: Model;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model }) => {
  const handleDownload = () => {
    // FIX: Previously this downloaded a fake ZIP containing text, which caused
    // "Unknown format or damaged" errors on Windows/macOS.
    // Now we download a valid .txt file with model metadata for demonstration purposes.
    
    const fileContent = `
BLENDER MODELS HUB - DETALHES DO MODELO
=======================================

Título: ${model.title}
Autor: ${model.author}
Categoria: ${model.category}
Data de Adição: ${model.dateAdded}
Tamanho Original Estimado: ${model.fileSize}

---------------------------------------
NOTA DE DEMONSTRAÇÃO:
Este é um aplicativo de demonstração frontend. 
Em um ambiente de produção real com backend, este arquivo 
seria o arquivo .zip ou .blend original do modelo 3D.

Como não há servidor de armazenamento conectado, 
geramos este arquivo de texto para confirmar que a 
funcionalidade de download foi acionada com sucesso.
---------------------------------------
    `.trim();

    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    // Using .txt extension ensures the OS opens it correctly without error
    link.download = `${model.title.replace(/\s+/g, '_')}_Info.txt`;
    
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-slate-200">
        <img 
          src={model.imageUrl} 
          alt={model.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-semibold bg-white/90 backdrop-blur-md text-brand-blue rounded-full shadow-sm">
            {model.category}
          </span>
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
           <button 
            onClick={handleDownload}
            className="bg-brand-orange text-white px-6 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 hover:bg-orange-600"
           >
             <Download size={18} />
             Download Info
           </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-brand-blue transition-colors">
          {model.title}
        </h3>
        <p className="text-slate-500 text-sm mb-6 flex-1 leading-relaxed line-clamp-3">
          {model.description}
        </p>

        {/* Metadata */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-400">
             <div className="flex items-center gap-1.5">
               <User size={14} />
               <span>{model.author}</span>
             </div>
             <div className="flex items-center gap-1.5">
               <Calendar size={14} />
               <span>{model.dateAdded}</span>
             </div>
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
              <FileBox size={16} />
              <span>{model.fileSize}</span>
            </div>
            <button 
              onClick={handleDownload}
              className="text-brand-orange text-sm font-semibold hover:underline decoration-2 underline-offset-4 flex items-center gap-1"
            >
              Baixar Detalhes
              <Download size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};