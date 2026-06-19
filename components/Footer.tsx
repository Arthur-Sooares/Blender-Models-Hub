import React from 'react';
import { BookOpen, MapPin, Mail, GitBranch, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold flex items-center gap-2">
              <BookOpen size={20} className="text-brand-orange" />
              Blender Models Hub
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Uma iniciativa educacional fomentando design open-source e colaboração.
              Apresentando o talento dos estudantes do IFNMG através da preservação arquitetônica digital.
            </p>
          </div>

          {/* Institution Column */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">IFNMG – Campus Januária</h4>
            <div className="flex items-start gap-2 text-sm text-slate-400">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>
                Fazenda São Geraldo, S/N<br />
                Bom Jardim, Januária - MG<br />
                CEP: 39480-000
              </span>
            </div>
            <a href="https://www.ifnmg.edu.br/januaria" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-brand-orange hover:text-white transition-colors">
               <Globe size={16} />
               Visite o Site Oficial
            </a>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Recursos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Documentação</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Licença (CC BY 4.0)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Diretrizes para Estudantes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Relatar um Problema</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Conecte-se</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-orange transition-colors text-white">
                <GitBranch size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-orange transition-colors text-white">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              Mantido pelo Departamento de Arquitetura e Engenharia Civil.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IFNMG – Campus Januária. Todos os direitos reservados.</p>
          <p className="mt-1">
            "Blender" é uma marca registrada da Blender Foundation. Este site não é afiliado à Blender Foundation.
          </p>
        </div>
      </div>
    </footer>
  );
};