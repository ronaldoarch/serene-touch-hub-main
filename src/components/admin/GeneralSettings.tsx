import { useState, useEffect } from "react";
import { Save, Globe, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/contexts/AdminContext";

export const GeneralSettings = () => {
  const { toast } = useToast();
  const { state, updateSiteSettings } = useAdmin();
  const [settings, setSettings] = useState(state.siteSettings);

  useEffect(() => {
    setSettings(state.siteSettings);
  }, [state.siteSettings]);

  const handleSave = () => {
    updateSiteSettings(settings);
    toast({
      title: "Configurações salvas!",
      description: "As alterações foram aplicadas automaticamente no site.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-serif font-bold mb-2">Configurações Gerais</h2>
        <p className="text-muted-foreground">
          Gerencie as informações básicas do seu site
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Básicas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span>Informações Básicas</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteTitle">Título do Site</Label>
              <Input
                id="siteTitle"
                value={settings.siteTitle}
                onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                placeholder="Título que aparece na aba do navegador"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="siteDescription">Descrição do Site</Label>
              <Textarea
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                placeholder="Descrição que aparece nos motores de busca"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Redes Sociais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span>Redes Sociais</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ogTitle">Título para Redes Sociais</Label>
              <Input
                id="ogTitle"
                value={settings.ogTitle}
                onChange={(e) => setSettings({ ...settings, ogTitle: e.target.value })}
                placeholder="Título que aparece quando compartilhado"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ogDescription">Descrição para Redes Sociais</Label>
              <Textarea
                id="ogDescription"
                value={settings.ogDescription}
                onChange={(e) => setSettings({ ...settings, ogDescription: e.target.value })}
                placeholder="Descrição que aparece quando compartilhado"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitterHandle">Handle do Twitter</Label>
              <Input
                id="twitterHandle"
                value={settings.twitterHandle}
                onChange={(e) => setSettings({ ...settings, twitterHandle: e.target.value })}
                placeholder="@seu_usuario"
              />
            </div>
          </CardContent>
        </Card>

        {/* Contato */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>Informações de Contato</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email de Contato</Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                placeholder="contato@anavrin.com.br"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactPhone">Telefone de Contato</Label>
              <Input
                id="contactPhone"
                value={settings.contactPhone}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                placeholder="(11) 99999-9999"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <h3 className="font-semibold text-sm mb-2">Como aparece no Google:</h3>
              <div className="text-sm">
                <div className="text-blue-600 font-medium">{settings.siteTitle}</div>
                <div className="text-green-700 text-xs">https://anavrin.com.br</div>
                <div className="text-gray-600 text-xs">{settings.siteDescription}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="btn-primary">
          <Save className="w-4 h-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
}; 