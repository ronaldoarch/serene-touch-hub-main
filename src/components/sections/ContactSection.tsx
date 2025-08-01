import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-elegant">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-wide uppercase">
            Entre em Contato
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-6">
            Agende Sua
            <span className="text-gradient"> Sessão</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos prontos para atendê-lo. Entre em contato e agende 
            sua experiência de relaxamento.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="spa-card p-8">
            <h3 className="text-2xl font-serif font-semibold mb-6">
              Envie uma Mensagem
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Seu nome" />
                <Input placeholder="Seu telefone" />
              </div>
              <Input placeholder="Seu e-mail" />
              <Input placeholder="Serviço de interesse" />
              <Textarea 
                placeholder="Mensagem (opcional)" 
                className="min-h-[120px]"
              />
              <Button className="btn-elegant w-full">
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="spa-card p-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Localização</h4>
                  <p className="text-muted-foreground">
                    Rua das Flores, 123 - Centro<br />
                    São Paulo, SP - 01234-567
                  </p>
                </div>
              </div>
            </div>

            <div className="spa-card p-6">
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Telefone</h4>
                  <p className="text-muted-foreground">(11) 99999-9999</p>
                </div>
              </div>
            </div>

            <div className="spa-card p-6">
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Horários</h4>
                  <div className="text-muted-foreground space-y-1">
                    <p>Segunda - Sexta: 9h - 20h</p>
                    <p>Sábado: 9h - 18h</p>
                    <p>Domingo: 10h - 16h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};