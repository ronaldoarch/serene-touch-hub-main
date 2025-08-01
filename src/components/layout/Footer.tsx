import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Flower2 } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";

export const Footer = () => {
  const { state } = useAdmin();
  
  return (
    <footer className="bg-gradient-to-br from-primary/5 to-secondary/5 border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Flower2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-serif font-semibold text-gradient">
                {state.siteSettings.siteTitle.split(' - ')[0]}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {state.content.footer.description}
            </p>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  {state.location.address.street} - {state.location.address.neighborhood}<br />
                  {state.location.address.city}, {state.location.address.state} - {state.location.address.zipCode}
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{state.location.contact.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{state.location.contact.email}</span>
              </div>
            </div>
          </div>

          {/* Horários */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Horários</h3>
            <div className="space-y-2 text-sm">
              {state.location.schedule.map((day) => (
                <div key={day.day} className="flex justify-between">
                  <span className="text-muted-foreground">{day.day}</span>
                  <span className="text-foreground">
                    {day.closed ? "Fechado" : `${day.open} - ${day.close}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Redes Sociais</h3>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:scale-110 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:scale-110 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:scale-110 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              Siga-nos para dicas de relaxamento e ofertas especiais
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/50 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 {state.siteSettings.siteTitle.split(' - ')[0]}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};