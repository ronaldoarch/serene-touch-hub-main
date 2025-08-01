import { useState, useEffect } from "react";
import { Save, MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/contexts/AdminContext";

interface Schedule {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export const LocationSettings = () => {
  const { toast } = useToast();
  const { state, updateLocation } = useAdmin();
  const [location, setLocation] = useState(state.location);

  useEffect(() => {
    setLocation(state.location);
  }, [state.location]);

  const handleSave = () => {
    updateLocation(location);
    toast({
      title: "Configurações salvas!",
      description: "As informações foram aplicadas automaticamente no site.",
    });
  };

  const updateSchedule = (index: number, field: keyof Schedule, value: string | boolean) => {
    const newSchedule = [...location.schedule];
    newSchedule[index] = { ...newSchedule[index], [field]: value };
    setLocation({ ...location, schedule: newSchedule });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-serif font-bold mb-2">Configurações de Localização</h2>
        <p className="text-muted-foreground">
          Gerencie endereço, horários de funcionamento e informações de contato
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Endereço */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Endereço</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="street">Rua e Número</Label>
              <Input
                id="street"
                value={location.address.street}
                onChange={(e) => setLocation({
                  ...location,
                  address: { ...location.address, street: e.target.value }
                })}
                placeholder="Rua das Flores, 123"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="neighborhood">Bairro</Label>
              <Input
                id="neighborhood"
                value={location.address.neighborhood}
                onChange={(e) => setLocation({
                  ...location,
                  address: { ...location.address, neighborhood: e.target.value }
                })}
                placeholder="Centro"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">Cidade</Label>
                <Input
                  id="city"
                  value={location.address.city}
                  onChange={(e) => setLocation({
                    ...location,
                    address: { ...location.address, city: e.target.value }
                  })}
                  placeholder="São Paulo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">Estado</Label>
                <Input
                  id="state"
                  value={location.address.state}
                  onChange={(e) => setLocation({
                    ...location,
                    address: { ...location.address, state: e.target.value }
                  })}
                  placeholder="SP"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="zipCode">CEP</Label>
              <Input
                id="zipCode"
                value={location.address.zipCode}
                onChange={(e) => setLocation({
                  ...location,
                  address: { ...location.address, zipCode: e.target.value }
                })}
                placeholder="01234-567"
              />
            </div>
          </CardContent>
        </Card>

        {/* Contato */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Informações de Contato</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                value={location.contact.phone}
                onChange={(e) => setLocation({
                  ...location,
                  contact: { ...location.contact, phone: e.target.value }
                })}
                placeholder="(11) 99999-9999"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                value={location.contact.whatsapp}
                onChange={(e) => setLocation({
                  ...location,
                  contact: { ...location.contact, whatsapp: e.target.value }
                })}
                placeholder="(11) 99999-9999"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={location.contact.email}
                onChange={(e) => setLocation({
                  ...location,
                  contact: { ...location.contact, email: e.target.value }
                })}
                placeholder="contato@anavrin.com.br"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Horários */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>Horários de Funcionamento</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {location.schedule.map((day, index) => (
              <div key={day.day} className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-32">
                  <Label className="text-sm font-medium">{day.day}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`closed-${index}`}
                    checked={day.closed}
                    onChange={(e) => updateSchedule(index, 'closed', e.target.checked)}
                    className="rounded"
                  />
                  <Label htmlFor={`closed-${index}`} className="text-sm">Fechado</Label>
                </div>
                {!day.closed && (
                  <>
                    <div className="flex items-center space-x-2">
                      <Label className="text-sm">Abre:</Label>
                      <Input
                        type="time"
                        value={day.open}
                        onChange={(e) => updateSchedule(index, 'open', e.target.value)}
                        className="w-24"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Label className="text-sm">Fecha:</Label>
                      <Input
                        type="time"
                        value={day.close}
                        onChange={(e) => updateSchedule(index, 'close', e.target.value)}
                        className="w-24"
                      />
                    </div>
                  </>
                )}
                {day.closed && (
                  <span className="text-sm text-muted-foreground">Fechado</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview - Como aparece no site</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-lg space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Endereço:</h4>
              <p className="text-sm">
                {location.address.street}<br />
                {location.address.neighborhood}<br />
                {location.address.city}, {location.address.state} - {location.address.zipCode}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Contato:</h4>
              <p className="text-sm">
                Telefone: {location.contact.phone}<br />
                WhatsApp: {location.contact.whatsapp}<br />
                Email: {location.contact.email}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Horários:</h4>
              <div className="text-sm space-y-1">
                {location.schedule.map((day) => (
                  <div key={day.day} className="flex justify-between">
                    <span>{day.day}</span>
                    <span>
                      {day.closed ? "Fechado" : `${day.open} - ${day.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="btn-primary">
          <Save className="w-4 h-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
}; 