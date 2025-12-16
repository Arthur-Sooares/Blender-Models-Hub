import React from 'react';
import { GraduationCap, Box, Users, Share2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="bg-brand-blue text-white py-20 px-4 pattern-grid-lg">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-block px-3 py-1 bg-brand-orange text-xs font-bold uppercase tracking-wider rounded-full mb-2">
            Institutional Project
          </span>
          <h1 className="text-4xl md:text-5xl font-bold">About the Hub</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Bridging the gap between academic theory and digital practice through Open Source 3D design.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        
        {/* Main Text */}
        <div className="prose prose-lg text-slate-600">
          <p>
            The <strong>Blender Models Hub</strong> is an initiative by the Department of Architecture and Civil Engineering at IFNMG – Campus Januária. It serves as a centralized platform to showcase, archive, and distribute the digital work produced by our students.
          </p>
          <p>
            Each model represents hours of dedication to learning photorealistic rendering, structural analysis, and parametric design. By making these assets free to download, we hope to assist other students, hobbyists, and professionals in their own creative journeys.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-orange mb-4">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Academic Excellence</h3>
            <p className="text-slate-600">
              Models are reviewed by professors for technical accuracy and topological quality before publication.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue mb-4">
              <Box size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Blender Native</h3>
            <p className="text-slate-600">
              Optimized specifically for Blender Cycles and Eevee engines, with PBR textures packed and ready.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500 mb-4">
              <Share2 size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Open License</h3>
            <p className="text-slate-600">
              All content is released under Creative Commons (CC BY 4.0), allowing for free use and adaptation.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-purple-500 mb-4">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Student Driven</h3>
            <p className="text-slate-600">
              Maintained by the Student Union of Architecture, providing real-world web dev and 3D experience.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Want to contribute?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            If you are a student at IFNMG and have a model you'd like to share, contact the department coordination.
          </p>
          <a href="mailto:contact@ifnmg.edu.br" className="inline-block bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
            Contact Coordination
          </a>
        </div>
      </div>
    </div>
  );
};