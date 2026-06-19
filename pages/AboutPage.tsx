import React from 'react';
import { GraduationCap, Box, Users, Share2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="bg-brand-blue text-white py-20 px-4 pattern-grid-lg">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-block px-3 py-1 bg-brand-orange text-xs font-bold uppercase tracking-wider rounded-full mb-2">
            Projeto Institucional
          </span>
          <h1 className="text-4xl md:text-5xl font-bold">Sobre o Projeto</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Diminuindo a lacuna entre teoria acadêmica e prática digital através do design 3D Open Source.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        
        {/* Main Text */}
        <div className="prose prose-lg text-slate-600">
          <p>
            O <strong>Blender Models Hub</strong> é uma iniciativa do Departamento de Arquitetura e Engenharia Civil do IFNMG – Campus Januária. Serve como uma plataforma centralizada para expor, arquivar e distribuir o trabalho digital produzido por nossos alunos.
          </p>
          <p>
            Cada modelo representa horas de dedicação ao aprendizado de renderização fotorrealista, análise estrutural e design paramétrico. Ao disponibilizar esses ativos gratuitamente para download, esperamos ajudar outros estudantes, entusiastas e profissionais em suas próprias jornadas criativas.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-orange mb-4">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Excelência Acadêmica</h3>
            <p className="text-slate-600">
              Modelos são revisados por professores quanto à precisão técnica e qualidade topológica antes da publicação.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue mb-4">
              <Box size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Nativo do Blender</h3>
            <p className="text-slate-600">
              Otimizado especificamente para os motores Blender Cycles e Eevee, com texturas PBR empacotadas e prontas.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500 mb-4">
              <Share2 size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Licença Aberta</h3>
            <p className="text-slate-600">
              Todo o conteúdo é liberado sob Creative Commons (CC BY 4.0), permitindo uso gratuito e adaptação.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-purple-500 mb-4">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Impulsionado por Alunos</h3>
            <p className="text-slate-600">
              Mantido pelo Grêmio Estudantil de Arquitetura, proporcionando experiência real em desenvolvimento web e 3D.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Quer contribuir?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Se você é estudante do IFNMG e tem um modelo que gostaria de compartilhar, entre em contato com a coordenação do departamento.
          </p>
          <a href="mailto:contact@ifnmg.edu.br" className="inline-block bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
            Contatar Coordenação
          </a>
        </div>
      </div>
    </div>
  );
};