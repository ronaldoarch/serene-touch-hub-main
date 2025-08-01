import { useState, useEffect } from "react";
import { Plus, Trash2, Image as ImageIcon, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAdmin, type GalleryImage } from "@/contexts/AdminContext";

export const GalleryManagement = () => {
  const { toast } = useToast();
  const { state, addGalleryImage, deleteGalleryImage } = useAdmin();
  const [images, setImages] = useState<GalleryImage[]>(state.gallery);

  useEffect(() => {
    setImages(state.gallery);
  }, [state.gallery]);

  const [newImage, setNewImage] = useState({
    src: "",
    alt: "",
    category: "Ambientes"
  });

  const categories = ["Ambientes", "Equipe", "Serviços", "Detalhes"];

  const handleAddImage = () => {
    if (newImage.src && newImage.alt) {
      const image: GalleryImage = {
        id: Date.now(),
        src: newImage.src,
        alt: newImage.alt,
        category: newImage.category
      };
      addGalleryImage(image);
      setNewImage({ src: "", alt: "", category: "Ambientes" });
      toast({
        title: "Imagem adicionada!",
        description: "A nova imagem foi adicionada automaticamente ao site.",
      });
    }
  };

  const handleDeleteImage = (id: number) => {
    deleteGalleryImage(id);
    toast({
      title: "Imagem removida!",
      description: "A imagem foi removida automaticamente do site.",
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNewImage({ ...newImage, src: url });
      toast({
        title: "Arquivo selecionado!",
        description: "O arquivo foi carregado com sucesso.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-serif font-bold mb-2">Gerenciar Galeria</h2>
        <p className="text-muted-foreground">
          Adicione, edite ou remova imagens da galeria do site
        </p>
      </div>

      {/* Adicionar Nova Imagem */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Adicionar Nova Imagem</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="imageUrl">URL da Imagem</Label>
              <Input
                id="imageUrl"
                value={newImage.src}
                onChange={(e) => setNewImage({ ...newImage, src: e.target.value })}
                placeholder="https://exemplo.com/imagem.jpg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="imageCategory">Categoria</Label>
              <Select
                value={newImage.category}
                onValueChange={(value) => setNewImage({ ...newImage, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="imageAlt">Descrição da Imagem</Label>
            <Input
              id="imageAlt"
              value={newImage.alt}
              onChange={(e) => setNewImage({ ...newImage, alt: e.target.value })}
              placeholder="Descrição da imagem para acessibilidade"
            />
          </div>
          
          {/* Upload de Arquivo */}
          <div className="space-y-2">
            <Label>Ou faça upload de um arquivo</Label>
            <div className="flex items-center space-x-2">
              <Input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="flex-1"
              />
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Button onClick={handleAddImage} className="btn-primary" disabled={!newImage.src || !newImage.alt}>
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Imagem
          </Button>
        </CardContent>
      </Card>

      {/* Lista de Imagens */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Imagens da Galeria</h3>
          <div className="text-sm text-muted-foreground">
            {images.length} imagem{images.length !== 1 ? 'ns' : ''}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <Card key={image.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteImage(image.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {image.alt}
                    </span>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {image.category}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    ID: {image.id}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Estatísticas */}
      <Card>
        <CardHeader>
          <CardTitle>Estatísticas da Galeria</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{images.length}</div>
              <div className="text-sm text-muted-foreground">Total de Imagens</div>
            </div>
            {categories.map((category) => (
              <div key={category} className="text-center">
                <div className="text-2xl font-bold text-secondary">
                  {images.filter(img => img.category === category).length}
                </div>
                <div className="text-sm text-muted-foreground">{category}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dicas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ImageIcon className="w-5 h-5" />
            <span>Dicas para Imagens</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Use imagens de alta qualidade (mínimo 800x600px)</p>
            <p>• Mantenha proporções consistentes (4:3 recomendado)</p>
            <p>• Adicione descrições detalhadas para acessibilidade</p>
            <p>• Organize as imagens por categorias para melhor navegação</p>
            <p>• Otimize as imagens para web para carregamento mais rápido</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 