import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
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
          <source src="https://assets.mixkit.co/videos/preview/mixkit-white-abstract-architecture-building-structure-33159-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight fade-in-up">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-400">
              3D Modeling
            </span>{" "}
            Is Here
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed fade-in-up delay-100">
            Access a curated library of high-fidelity Blender models created by the innovative students of 
            <span className="font-semibold text-white ml-1">IFNMG – Campus Januária</span>. 
            Free, open-source, and ready for your next architectural project.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 fade-in-up delay-200">
            <Link 
              to="/models"
              className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              Download Models
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/about"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white text-white rounded-lg font-semibold transition-all hover:bg-white/10 flex items-center justify-center backdrop-blur-sm"
            >
              Learn More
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