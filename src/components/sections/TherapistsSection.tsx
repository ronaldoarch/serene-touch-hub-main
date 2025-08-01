import { Star, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin } from "@/contexts/AdminContext";

export const TherapistsSection = () => {
  const { state } = useAdmin();
  
  return (
    <section id="therapists" className="section-padding bg-gradient-elegant">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-wide uppercase">
            Nossa Equipe
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-6">
            {state.content.therapists.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {state.content.therapists.description}
          </p>
        </div>

        {/* Therapists Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {state.therapists.map((therapist) => (
            <div
              key={therapist.id}
              className="spa-card p-6 group hover:shadow-luxury"
            >
              {therapist.featured && (
                <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                  <Award className="w-3 h-3 mr-1" />
                  Destaque
                </Badge>
              )}

              <div className="flex flex-col md:flex-row gap-6">
                {/* Photo */}
                <div className="relative">
                  <div className="w-32 h-32 mx-auto md:mx-0 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/40 transition-colors duration-300">
                    <img
                      src={therapist.image}
                      alt={therapist.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute -bottom-2 left-1/2 md:left-4 transform -translate-x-1/2 md:translate-x-0 bg-white shadow-soft rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-secondary fill-current" />
                    <span className="text-sm font-semibold">{therapist.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {therapist.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{therapist.experience} de experiência</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {therapist.description}
                  </p>

                  {/* Specialties */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Especialidades:</h4>
                    <div className="flex flex-wrap gap-2">
                      {therapist.specialties.map((specialty, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs bg-primary/10 text-primary hover:bg-primary/20"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Certificações:</h4>
                    <ul className="space-y-1">
                      {therapist.certifications.map((cert, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-center">
                          <div className="w-1 h-1 bg-secondary rounded-full mr-2"></div>
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="btn-primary">
                    Agendar com {therapist.name.split(' ')[0]}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center">
          <div className="bg-background spa-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Equipe em Constante Crescimento
            </h3>
            <p className="text-muted-foreground mb-6">
              Estamos sempre em busca de novos talentos para oferecer ainda mais 
              opções de tratamento e satisfação para nossos clientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-primary">
                Ver Todos os Terapeutas
              </Button>
              <Button variant="outline">
                Trabalhe Conosco
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};