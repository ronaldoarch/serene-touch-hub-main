import { useState } from "react";
import { Settings, Users, FileText, MapPin, Image, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GeneralSettings } from "@/components/admin/GeneralSettings";
import { TherapistsManagement } from "@/components/admin/TherapistsManagement";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { LocationSettings } from "@/components/admin/LocationSettings";
import { GalleryManagement } from "@/components/admin/GalleryManagement";

export const Admin = () => {
  const [activeTab, setActiveTab] = useState("general");

  const menuItems = [
    {
      id: "general",
      title: "Configurações Gerais",
      icon: Settings,
      description: "Título, descrições e informações básicas"
    },
    {
      id: "therapists",
      title: "Gerenciar Terapeutas",
      icon: Users,
      description: "Adicionar, editar e remover terapeutas"
    },
    {
      id: "content",
      title: "Editor de Conteúdo",
      icon: FileText,
      description: "Editar textos e seções do site"
    },
    {
      id: "location",
      title: "Configurações de Localização",
      icon: MapPin,
      description: "Endereço, horários e contatos"
    },
    {
      id: "gallery",
      title: "Gerenciar Galeria",
      icon: Image,
      description: "Adicionar e remover imagens"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-serif font-semibold text-gradient">
                Anavrin - Painel Admin
              </span>
            </div>
            <Button variant="outline" onClick={() => window.open('/', '_blank')}>
              Ver Site
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg">Menu de Administração</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {menuItems.map((item) => (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? "default" : "ghost"}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setActiveTab(item.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <item.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div className="text-left">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsContent value="general" className="space-y-6">
                <GeneralSettings />
              </TabsContent>
              
              <TabsContent value="therapists" className="space-y-6">
                <TherapistsManagement />
              </TabsContent>
              
              <TabsContent value="content" className="space-y-6">
                <ContentEditor />
              </TabsContent>
              
              <TabsContent value="location" className="space-y-6">
                <LocationSettings />
              </TabsContent>
              
              <TabsContent value="gallery" className="space-y-6">
                <GalleryManagement />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}; 