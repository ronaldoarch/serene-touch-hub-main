import { Button } from "@/components/ui/button";
import { Sparkles, ArrowDown } from "lucide-react";
import heroImage from "@/assets/spa-hero.jpg";

export const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Spa de luxo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-medium tracking-wide">
              EXPERIÊNCIA ÚNICA DE RELAXAMENTO
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
            Seu Refúgio de{" "}
            <span className="text-secondary">
              Tranquilidade
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
            Descubra o equilíbrio perfeito entre corpo e mente através de 
            nossas massagens terapêuticas em um ambiente de puro luxo e serenidade.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="btn-secondary">
              Agendar Massagem
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              Nossos Serviços
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <ArrowDown className="w-6 h-6" />
      </div>
    </section>
  );
};