import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Star, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAdmin, type Therapist } from "@/contexts/AdminContext";
import React from "react";

export const TherapistsManagement = () => {
  const { toast } = useToast();
  const { state, updateTherapists, addTherapist, updateTherapist, deleteTherapist } = useAdmin();
  const [therapists, setTherapists] = useState<Therapist[]>(state.therapists);

  useEffect(() => {
    setTherapists(state.therapists);
  }, [state.therapists]);

  const [editingTherapist, setEditingTherapist] = useState<Therapist | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (therapist: Therapist) => {
    if (editingTherapist) {
      updateTherapist(therapist);
    } else {
      addTherapist({ ...therapist, id: Date.now() });
    }
    setIsDialogOpen(false);
    setEditingTherapist(null);
    toast({
      title: "Terapeuta salvo!",
      description: "As alterações foram aplicadas automaticamente no site.",
    });
  };

  const handleDelete = (id: number) => {
    deleteTherapist(id);
    toast({
      title: "Terapeuta removido!",
      description: "O terapeuta foi removido automaticamente do site.",
    });
  };

  const handleEdit = (therapist: Therapist) => {
    setEditingTherapist(therapist);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingTherapist(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold mb-2">Gerenciar Terapeutas</h2>
          <p className="text-muted-foreground">
            Adicione, edite ou remova terapeutas da sua equipe
          </p>
        </div>
        <Button onClick={handleAdd} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Terapeuta
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {therapists.map((therapist) => (
          <Card key={therapist.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                    <img
                      src={therapist.image}
                      alt={therapist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{therapist.name}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{therapist.experience} de experiência</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(therapist)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(therapist.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-secondary fill-current" />
                <span className="font-semibold">{therapist.rating}</span>
                {therapist.featured && (
                  <Badge className="bg-secondary text-secondary-foreground">
                    <Award className="w-3 h-3 mr-1" />
                    Destaque
                  </Badge>
                )}
              </div>

              <p className="text-sm text-muted-foreground">
                {therapist.description}
              </p>

              <div>
                <h4 className="text-sm font-medium mb-2">Especialidades:</h4>
                <div className="flex flex-wrap gap-1">
                  {therapist.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Certificações:</h4>
                <ul className="space-y-1">
                  {therapist.certifications.map((cert, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-center">
                      <div className="w-1 h-1 bg-secondary rounded-full mr-2"></div>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <TherapistDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        therapist={editingTherapist}
        onSave={handleSave}
      />
    </div>
  );
};

interface TherapistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  therapist: Therapist | null;
  onSave: (therapist: Therapist) => void;
}

const TherapistDialog = ({ open, onOpenChange, therapist, onSave }: TherapistDialogProps) => {
  const [formData, setFormData] = useState<Partial<Therapist>>({
    name: "",
    experience: "",
    rating: 5.0,
    image: "",
    description: "",
    specialties: [],
    certifications: [],
    featured: false
  });

  const [newSpecialty, setNewSpecialty] = useState("");
  const [newCertification, setNewCertification] = useState("");

  React.useEffect(() => {
    if (therapist) {
      setFormData(therapist);
    } else {
      setFormData({
        name: "",
        experience: "",
        rating: 5.0,
        image: "",
        description: "",
        specialties: [],
        certifications: [],
        featured: false
      });
    }
  }, [therapist]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.description) {
      onSave({
        id: therapist?.id || Date.now(),
        name: formData.name,
        experience: formData.experience || "",
        rating: formData.rating || 5.0,
        image: formData.image || "",
        description: formData.description,
        specialties: formData.specialties || [],
        certifications: formData.certifications || [],
        featured: formData.featured || false
      });
    }
  };

  const addSpecialty = () => {
    if (newSpecialty.trim()) {
      setFormData({
        ...formData,
        specialties: [...(formData.specialties || []), newSpecialty.trim()]
      });
      setNewSpecialty("");
    }
  };

  const removeSpecialty = (index: number) => {
    setFormData({
      ...formData,
      specialties: formData.specialties?.filter((_, i) => i !== index)
    });
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setFormData({
        ...formData,
        certifications: [...(formData.certifications || []), newCertification.trim()]
      });
      setNewCertification("");
    }
  };

  const removeCertification = (index: number) => {
    setFormData({
      ...formData,
      certifications: formData.certifications?.filter((_, i) => i !== index)
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {therapist ? "Editar Terapeuta" : "Adicionar Terapeuta"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Experiência</Label>
              <Input
                id="experience"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="ex: 8 anos"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rating">Avaliação</Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">URL da Imagem</Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="/src/assets/therapist-1.jpg"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Especialidades</Label>
              <div className="flex space-x-2">
                <Input
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  placeholder="Nova especialidade"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
                />
                <Button type="button" onClick={addSpecialty} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.specialties?.map((specialty, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                    <span>{specialty}</span>
                    <button
                      type="button"
                      onClick={() => removeSpecialty(index)}
                      className="ml-1 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Certificações</Label>
              <div className="flex space-x-2">
                <Input
                  value={newCertification}
                  onChange={(e) => setNewCertification(e.target.value)}
                  placeholder="Nova certificação"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCertification())}
                />
                <Button type="button" onClick={addCertification} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.certifications?.map((cert, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                    <span>{cert}</span>
                    <button
                      type="button"
                      onClick={() => removeCertification(index)}
                      className="ml-1 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <Label htmlFor="featured">Destacar este terapeuta</Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="btn-primary">
              {therapist ? "Salvar Alterações" : "Adicionar Terapeuta"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}; 