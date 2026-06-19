import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-start">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=2000"
        >
          {/* Using a blue/white abstract architectural/3D video similar to the user's request */}
          <source src="https://cdn.pixabay.com/video/2023/10/19/185764-876126487_large.mp4" type="video/mp4" />
          Seu navegador não suporta a tag de vídeo.
        </video>
        {/* Gradients to make text readable on the left */}
        <div className="absolute inset-0 bg-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
      </div>

      {/* Content - Left Aligned */}
      <div className="relative z-10 px-4 md:px-12 lg:px-20 max-w-4xl w-full">
        <div className="space-y-6 text-left">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight fade-in-up">
            O Futuro da <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-400">
              Modelagem 3D
            </span>{" "}
            Está Aqui
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-light leading-relaxed fade-in-up delay-100">
            Acesse uma biblioteca curada de modelos Blender de alta fidelidade criados pelos inovadores estudantes do
            <span className="font-semibold text-white ml-1">IFNMG – Campus Januária</span>. 
            Gratuito, código aberto e pronto para o seu próximo projeto arquitetônico.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 pt-4 fade-in-up delay-200">
            <Link 
              to="/models"
              className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              Baixar Modelos
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/about"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 border-2 border-white/30 hover:border-white text-white rounded-lg font-semibold transition-all hover:bg-white/20 flex items-center justify-center backdrop-blur-sm"
            >
              Saiba Mais
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};
