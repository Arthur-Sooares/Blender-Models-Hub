import React from 'react';
import { Hero } from '../components/Hero';
import { ModelList } from '../components/ModelList';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      <ModelList 
        limit={3} 
        title="Modelos em Destaque"
        subtitle="Descubra as últimas contribuições de alta fidelidade dos nossos estudantes de arquitetura e engenharia."
      />
      
      {/* Short About Section on Home */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Educação Open Source</h2>
          <p className="max-w-3xl mx-auto text-lg text-slate-600 mb-8">
            Esta plataforma serve como um repositório digital para o IFNMG - Campus Januária.
            Ao compartilhar esses ativos 3D, buscamos contribuir para a comunidade global de Blender
            enquanto preservamos o patrimônio arquitetônico do nosso campus.
          </p>
          <Link 
            to="/about" 
            className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-orange-700 transition-colors"
          >
            Nossa Missão
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};