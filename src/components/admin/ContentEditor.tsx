import { useState, useEffect } from "react";
import { Save, FileText, Home, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/contexts/AdminContext";

export const ContentEditor = () => {
  const { toast } = useToast();
  const { state, updateContent } = useAdmin();
  const [content, setContent] = useState(state.content);

  useEffect(() => {
    setContent(state.content);
  }, [state.content]);

  const handleSave = () => {
    // Atualizar cada seção do conteúdo
    Object.keys(content).forEach((section) => {
      updateContent(section as keyof typeof content, content[section as keyof typeof content]);
    });
    
    toast({
      title: "Conteúdo salvo!",
      description: "As alterações foram aplicadas automaticamente no site.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-serif font-bold mb-2">Editor de Conteúdo</h2>
        <p className="text-muted-foreground">
          Edite os textos e conteúdo de todas as seções do site
        </p>
      </div>

      <Tabs defaultValue="hero" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="hero" className="flex items-center space-x-2">
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Hero</span>
          </TabsTrigger>
          <TabsTrigger value="about" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Sobre</span>
          </TabsTrigger>
          <TabsTrigger value="services" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Serviços</span>
          </TabsTrigger>
          <TabsTrigger value="therapists" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Terapeutas</span>
          </TabsTrigger>
          <TabsTrigger value="gallery" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Galeria</span>
          </TabsTrigger>
          <TabsTrigger value="footer" className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">Footer</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hero" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seção Hero (Página Inicial)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="heroTitle">Título Principal</Label>
                <Input
                  id="heroTitle"
                  value={content.hero.title}
                  onChange={(e) => setContent({
                    ...content,
                    hero: { ...content.hero, title: e.target.value }
                  })}
                  placeholder="Seu Refúgio de Tranquilidade"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Subtítulo</Label>
                <Input
                  id="heroSubtitle"
                  value={content.hero.subtitle}
                  onChange={(e) => setContent({
                    ...content,
                    hero: { ...content.hero, subtitle: e.target.value }
                  })}
                  placeholder="Tranquilo e Relaxante"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroDescription">Descrição</Label>
                <Textarea
                  id="heroDescription"
                  value={content.hero.description}
                  onChange={(e) => setContent({
                    ...content,
                    hero: { ...content.hero, description: e.target.value }
                  })}
                  placeholder="Descrição da seção hero"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="about" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seção Sobre</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aboutTitle">Título da Seção</Label>
                <Input
                  id="aboutTitle"
                  value={content.about.title}
                  onChange={(e) => setContent({
                    ...content,
                    about: { ...content.about, title: e.target.value }
                  })}
                  placeholder="Sobre o Anavrin"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aboutSubtitle">Subtítulo</Label>
                <Input
                  id="aboutSubtitle"
                  value={content.about.subtitle}
                  onChange={(e) => setContent({
                    ...content,
                    about: { ...content.about, subtitle: e.target.value }
                  })}
                  placeholder="Mais de 10 anos dedicados ao seu satisfação"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aboutDescription1">Primeiro Parágrafo</Label>
                <Textarea
                  id="aboutDescription1"
                  value={content.about.description1}
                  onChange={(e) => setContent({
                    ...content,
                    about: { ...content.about, description1: e.target.value }
                  })}
                  placeholder="Primeiro parágrafo da seção sobre"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aboutDescription2">Segundo Parágrafo</Label>
                <Textarea
                  id="aboutDescription2"
                  value={content.about.description2}
                  onChange={(e) => setContent({
                    ...content,
                    about: { ...content.about, description2: e.target.value }
                  })}
                  placeholder="Segundo parágrafo da seção sobre"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seção Serviços</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="servicesTitle">Título da Seção</Label>
                <Input
                  id="servicesTitle"
                  value={content.services.title}
                  onChange={(e) => setContent({
                    ...content,
                    services: { ...content.services, title: e.target.value }
                  })}
                  placeholder="Terapias de Relaxamento"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="servicesDescription">Descrição</Label>
                <Textarea
                  id="servicesDescription"
                  value={content.services.description}
                  onChange={(e) => setContent({
                    ...content,
                    services: { ...content.services, description: e.target.value }
                  })}
                  placeholder="Descrição da seção de serviços"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="therapists" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seção Terapeutas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="therapistsTitle">Título da Seção</Label>
                <Input
                  id="therapistsTitle"
                  value={content.therapists.title}
                  onChange={(e) => setContent({
                    ...content,
                    therapists: { ...content.therapists, title: e.target.value }
                  })}
                  placeholder="Terapeutas Especializados"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="therapistsDescription">Descrição</Label>
                <Textarea
                  id="therapistsDescription"
                  value={content.therapists.description}
                  onChange={(e) => setContent({
                    ...content,
                    therapists: { ...content.therapists, description: e.target.value }
                  })}
                  placeholder="Descrição da seção de terapeutas"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gallery" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seção Galeria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="galleryTitle">Título da Seção</Label>
                <Input
                  id="galleryTitle"
                  value={content.gallery.title}
                  onChange={(e) => setContent({
                    ...content,
                    gallery: { ...content.gallery, title: e.target.value }
                  })}
                  placeholder="Ambiente de Tranquilidade"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="galleryDescription">Descrição</Label>
                <Textarea
                  id="galleryDescription"
                  value={content.gallery.description}
                  onChange={(e) => setContent({
                    ...content,
                    gallery: { ...content.gallery, description: e.target.value }
                  })}
                  placeholder="Descrição da seção de galeria"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="footer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rodapé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="footerDescription">Descrição</Label>
                <Textarea
                  id="footerDescription"
                  value={content.footer.description}
                  onChange={(e) => setContent({
                    ...content,
                    footer: { ...content.footer, description: e.target.value }
                  })}
                  placeholder="Descrição do rodapé"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="btn-primary">
          <Save className="w-4 h-4 mr-2" />
          Salvar Conteúdo
        </Button>
      </div>
    </div>
  );
}; 