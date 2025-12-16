import React from 'react';
import { ModelCard } from './ModelCard';
import { models } from '../data';
import { Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ModelListProps {
  limit?: number;
  title?: string;
  subtitle?: string;
}

export const ModelList: React.FC<ModelListProps> = ({ 
  limit, 
  title = "Available Model Packs",
  subtitle = "Browse our collection of high-quality architectural and structural assets. All models are optimized for Blender and free to use for educational purposes."
}) => {
  const displayedModels = limit ? models.slice(0, limit) : models;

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
        </div>

        {/* Bottom CTA */}
        {limit && (
          <div className="mt-16 text-center">
            <p className="text-slate-500 mb-6">
              This is just a preview. Explore the full catalog for more.
            </p>
            <Link 
              to="/models"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-white hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              View Full Archive
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};