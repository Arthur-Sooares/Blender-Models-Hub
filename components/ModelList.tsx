import React from 'react';
import { ModelCard } from './ModelCard';
import { useModels } from '../context/ModelContext'; // Use context
import { Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ModelListProps {
  limit?: number;
  title?: string;
  subtitle?: string;
  // Optional override for filtering
  filteredModels?: any[];
}

export const ModelList: React.FC<ModelListProps> = ({ 
  limit, 
  title = "Pacotes de Modelos Disponíveis",
  subtitle = "Navegue pela nossa coleção de ativos arquitetônicos e estruturais de alta qualidade. Todos os modelos são otimizados para Blender e gratuitos para fins educacionais.",
  filteredModels
}) => {
  const { models } = useModels(); // Get models from Context
  
  // Use passed filtered models OR the global context list
  const sourceList = filteredModels || models;
  const displayedModels = limit ? sourceList.slice(0, limit) : sourceList;

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center p-2 bg-brand-blue/10 rounded-full mb-4">
            <Layers className="text-brand-blue" size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600">
            {subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedModels.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
          {displayedModels.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
              Nenhum modelo encontrado.
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        {limit && (
          <div className="mt-16 text-center">
            <p className="text-slate-500 mb-6">
              Esta é apenas uma prévia. Explore o catálogo completo para mais.
            </p>
            <Link 
              to="/models"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-white hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              Ver Acervo Completo
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};