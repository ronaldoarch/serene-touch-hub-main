import { Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin } from "@/contexts/AdminContext";

const services = [
  {
    name: "Massagem Relaxante",
    description: "Técnica suave que alivia tensões e promove relaxamento profundo através de movimentos circulares e pressão leve.",
    duration: "60 min",
    price: "R$ 180",
    popular: true,
    benefits: ["Reduz o estresse", "Melhora a circulação", "Alivia tensões musculares"]
  },
  {
    name: "Massagem Terapêutica",
    description: "Tratamento focado em pontos específicos de tensão, ideal para alívio de dores e desconfortos musculares.",
    duration: "90 min",
    price: "R$ 250",
    popular: false,
    benefits: ["Alívio de dores", "Recuperação muscular", "Melhora da postura"]
  },
  {
    name: "Massagem com Pedras Quentes",
    description: "Terapia luxuosa que combina massagem tradicional com pedras vulcânicas aquecidas para relaxamento profundo.",
    duration: "75 min",
    price: "R$ 220",
    popular: true,
    benefits: ["Relaxamento profundo", "Melhora da circulação", "Alívio do estresse"]
  },
  {
    name: "Massagem Ayurvédica",
    description: "Técnica milenar indiana que equilibra corpo e mente através de óleos aromáticos e movimentos específicos.",
    duration: "90 min",
    price: "R$ 280",
    popular: false,
    benefits: ["Equilíbrio energético", "Desintoxicação", "Renovação celular"]
  },
  {
    name: "Reflexologia",
    description: "Técnica que estimula pontos reflexos nos pés para promover relaxamento geral e equilíbrio corporal.",
    duration: "45 min",
    price: "R$ 150",
    popular: false,
    benefits: ["Equilibra o organismo", "Estimula a circulação", "Promove relaxamento"]
  },
  {
    name: "Massagem Casal",
    description: "Experiência romântica para duas pessoas, perfeita para compartilhar momentos especiais de relaxamento.",
    duration: "60 min",
    price: "R$ 320",
    popular: true,
    benefits: ["Experiência romântica", "Relaxamento conjunto", "Momento especial"]
  }
];

export const ServicesSection = () => {
  const { state } = useAdmin();
  
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-wide uppercase">
            Nossos Serviços
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-6">
            {state.content.services.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {state.content.services.description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="spa-card p-6 group relative overflow-hidden"
            >
              {service.popular && (
                <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              )}
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-foreground">Benefícios:</h4>
                  <ul className="space-y-1">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-xs text-muted-foreground flex items-center">
                        <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Duration and Price */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="text-lg font-semibold text-primary">
                    {service.price}
                  </div>
                </div>

                {/* CTA Button */}
                <Button className="w-full btn-primary group-hover:btn-elegant transition-all duration-300">
                  Agendar Agora
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-elegant spa-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-muted-foreground mb-6">
              Entre em contato conosco para criar um tratamento personalizado 
              especialmente para você.
            </p>
            <Button className="btn-elegant">
              Consulta Personalizada
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};