import React from 'react';
import { Hero } from '../components/Hero';
import { ModelList } from '../components/ModelList';

export const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      <ModelList 
        limit={3} 
        title="Featured Models"
        subtitle="Discover the latest high-fidelity contributions from our architecture and engineering students."
      />
      
      {/* Short About Section on Home */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Open Source Education</h2>
          <p className="max-w-3xl mx-auto text-lg text-slate-600 mb-8">
            This platform serves as a digital repository for IFNMG - Campus Januária. 
            By sharing these 3D assets, we aim to contribute to the global Blender community 
            while preserving the architectural heritage of our campus.
          </p>
        </div>
      </section>
    </div>
  );
};