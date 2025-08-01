import { Heart, Award, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/contexts/AdminContext";

const features = [
  {
    icon: Heart,
    title: "Satisfação Completa",
    description: "Cuidamos do seu corpo e mente com técnicas exclusivas de relaxamento."
  },
  {
    icon: Award,
    title: "Profissionais Certificados",
    description: "Equipe especializada com anos de experiência em terapias corporais."
  },
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description: "Cada sessão é adaptada às suas necessidades específicas."
  },
  {
    icon: Clock,
    title: "Flexibilidade de Horários",
    description: "Aberto todos os dias com horários que se adaptam à sua rotina."
  }
];

export const AboutSection = () => {
  const { state } = useAdmin();
  
  return (
    <section id="about" className="section-padding bg-gradient-elegant">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div>
              <span className="text-primary font-semibold text-sm tracking-wide uppercase">
                {state.content.about.title}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-4">
                {state.content.about.subtitle}
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {state.content.about.description1}
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {state.content.about.description2}
            </p>
            
            <Button className="btn-primary">
              Conheça Nossa História
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="spa-card p-6 text-center group hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};