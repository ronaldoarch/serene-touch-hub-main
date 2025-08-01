import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Tipos para o estado
interface Therapist {
  id: number;
  name: string;
  experience: string;
  rating: number;
  image: string;
  description: string;
  specialties: string[];
  certifications: string[];
  featured: boolean;
}

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

interface Schedule {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

interface AdminState {
  // Configurações Gerais
  siteSettings: {
    siteTitle: string;
    siteDescription: string;
    ogTitle: string;
    ogDescription: string;
    contactEmail: string;
    contactPhone: string;
    twitterHandle: string;
  };
  
  // Conteúdo do Site
  content: {
    hero: {
      title: string;
      subtitle: string;
      description: string;
    };
    about: {
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
    };
    services: {
      title: string;
      description: string;
    };
    therapists: {
      title: string;
      description: string;
    };
    gallery: {
      title: string;
      description: string;
    };
    footer: {
      description: string;
    };
  };
  
  // Terapeutas
  therapists: Therapist[];
  
  // Localização
  location: {
    address: {
      street: string;
      neighborhood: string;
      city: string;
      state: string;
      zipCode: string;
    };
    contact: {
      phone: string;
      whatsapp: string;
      email: string;
    };
    schedule: Schedule[];
  };
  
  // Galeria
  gallery: GalleryImage[];
}

// Estado inicial
const initialState: AdminState = {
  siteSettings: {
    siteTitle: "Anavrin - Massagens com Finalização",
    siteDescription: "Clínica especializada em massagens relaxantes com finalização. Descubra nossa equipe de terapeutas especializados.",
    ogTitle: "Anavrin - Massagens com Finalização",
    ogDescription: "Clínica especializada em massagens relaxantes com finalização",
    contactEmail: "contato@anavrin.com.br",
    contactPhone: "(11) 99999-9999",
    twitterHandle: "@anavrin_spa"
  },
  content: {
    hero: {
      title: "Seu Refúgio de Tranquilidade",
      subtitle: "Tranquilo e Relaxante",
      description: "Descubra o verdadeiro relaxamento em um ambiente exclusivo e acolhedor."
    },
    about: {
      title: "Sobre o Anavrin",
      subtitle: "Mais de 10 anos dedicados ao seu satisfação",
      description1: "No Anavrin, acreditamos que o verdadeiro relaxamento é uma arte. Nosso espaço foi cuidadosamente projetado para oferecer uma experiência completa, onde cada detalhe contribui para o seu momento de satisfação e renovação.",
      description2: "Combinamos técnicas ancestrais de massagem com as mais modernas práticas de relaxamento, criando um ambiente único onde você encontra o prazer e satisfação que merece."
    },
    services: {
      title: "Terapias de Relaxamento",
      description: "Descubra nossa seleção exclusiva de massagens e terapias, cuidadosamente desenvolvidas para proporcionar relaxamento e renovação completa."
    },
    therapists: {
      title: "Terapeutas Especializados",
      description: "Conheça nossa equipe de profissionais altamente qualificados, dedicados a proporcionar a melhor experiência de satisfação para você."
    },
    gallery: {
      title: "Ambiente de Tranquilidade",
      description: "Conheça nossos espaços cuidadosamente projetados para proporcionar uma experiência única de relaxamento e satisfação."
    },
    footer: {
      description: "Sua clínica especializada em massagens relaxantes com finalização. Oferecemos as melhores massagens em um ambiente discreto e acolhedor."
    }
  },
  therapists: [
    {
      id: 1,
      name: "Ana Clara Silva",
      experience: "8 anos",
      rating: 4.9,
      image: "/src/assets/therapist-1.jpg",
      description: "Especialista em técnicas de relaxamento profundo, Ana combina sua experiência em terapias orientais com métodos modernos de satisfação.",
      specialties: ["Massagem Relaxante", "Pedras Quentes", "Aromaterapia"],
      certifications: ["Terapeuta Certificada", "Especialista em Ayurveda"],
      featured: true
    },
    {
      id: 2,
      name: "Marina Santos",
      experience: "12 anos",
      rating: 5.0,
      image: "/src/assets/therapist-2.jpg",
      description: "Com mais de uma década de experiência, Marina é especializada em tratamentos terapêuticos e alívio de tensões corporais.",
      specialties: ["Massagem Terapêutica", "Reflexologia", "Quick Massage"],
      certifications: ["Fisioterapeuta", "Especialista em Massoterapia"],
      featured: true
    }
  ],
  location: {
    address: {
      street: "Rua das Flores, 123",
      neighborhood: "Centro",
      city: "São Paulo",
      state: "SP",
      zipCode: "01234-567"
    },
    contact: {
      phone: "(11) 99999-9999",
      whatsapp: "(11) 99999-9999",
      email: "contato@anavrin.com.br"
    },
    schedule: [
      { day: "Segunda-feira", open: "09:00", close: "20:00", closed: false },
      { day: "Terça-feira", open: "09:00", close: "20:00", closed: false },
      { day: "Quarta-feira", open: "09:00", close: "20:00", closed: false },
      { day: "Quinta-feira", open: "09:00", close: "20:00", closed: false },
      { day: "Sexta-feira", open: "09:00", close: "20:00", closed: false },
      { day: "Sábado", open: "09:00", close: "18:00", closed: false },
      { day: "Domingo", open: "10:00", close: "16:00", closed: false }
    ]
  },
  gallery: [
    {
      id: 1,
      src: "/src/assets/spa-hero.jpg",
      alt: "Sala de Massagem Luxuosa",
      category: "Ambientes"
    },
    {
      id: 2,
      src: "/src/assets/spa-room-1.jpg",
      alt: "Sala Privativa",
      category: "Ambientes"
    },
    {
      id: 3,
      src: "/src/assets/therapist-1.jpg",
      alt: "Terapeuta Profissional",
      category: "Equipe"
    },
    {
      id: 4,
      src: "/src/assets/therapist-2.jpg",
      alt: "Sessão de Massagem",
      category: "Serviços"
    }
  ]
};

// Tipos de ações
type AdminAction =
  | { type: 'UPDATE_SITE_SETTINGS'; payload: Partial<AdminState['siteSettings']> }
  | { type: 'UPDATE_CONTENT'; payload: { section: keyof AdminState['content']; data: any } }
  | { type: 'UPDATE_THERAPISTS'; payload: Therapist[] }
  | { type: 'ADD_THERAPIST'; payload: Therapist }
  | { type: 'UPDATE_THERAPIST'; payload: Therapist }
  | { type: 'DELETE_THERAPIST'; payload: number }
  | { type: 'UPDATE_LOCATION'; payload: Partial<AdminState['location']> }
  | { type: 'UPDATE_GALLERY'; payload: GalleryImage[] }
  | { type: 'ADD_GALLERY_IMAGE'; payload: GalleryImage }
  | { type: 'DELETE_GALLERY_IMAGE'; payload: number }
  | { type: 'RESET_STATE'; payload: AdminState };

// Reducer
function adminReducer(state: AdminState, action: AdminAction): AdminState {
  switch (action.type) {
    case 'UPDATE_SITE_SETTINGS':
      return {
        ...state,
        siteSettings: { ...state.siteSettings, ...action.payload }
      };
    
    case 'UPDATE_CONTENT':
      return {
        ...state,
        content: {
          ...state.content,
          [action.payload.section]: { ...state.content[action.payload.section], ...action.payload.data }
        }
      };
    
    case 'UPDATE_THERAPISTS':
      return {
        ...state,
        therapists: action.payload
      };
    
    case 'ADD_THERAPIST':
      return {
        ...state,
        therapists: [...state.therapists, action.payload]
      };
    
    case 'UPDATE_THERAPIST':
      return {
        ...state,
        therapists: state.therapists.map(t => 
          t.id === action.payload.id ? action.payload : t
        )
      };
    
    case 'DELETE_THERAPIST':
      return {
        ...state,
        therapists: state.therapists.filter(t => t.id !== action.payload)
      };
    
    case 'UPDATE_LOCATION':
      return {
        ...state,
        location: { ...state.location, ...action.payload }
      };
    
    case 'UPDATE_GALLERY':
      return {
        ...state,
        gallery: action.payload
      };
    
    case 'ADD_GALLERY_IMAGE':
      return {
        ...state,
        gallery: [...state.gallery, action.payload]
      };
    
    case 'DELETE_GALLERY_IMAGE':
      return {
        ...state,
        gallery: state.gallery.filter(img => img.id !== action.payload)
      };
    
    case 'RESET_STATE':
      return action.payload;
    
    default:
      return state;
  }
}

// Context
interface AdminContextType {
  state: AdminState;
  dispatch: React.Dispatch<AdminAction>;
  updateSiteSettings: (settings: Partial<AdminState['siteSettings']>) => void;
  updateContent: (section: keyof AdminState['content'], data: any) => void;
  updateTherapists: (therapists: Therapist[]) => void;
  addTherapist: (therapist: Therapist) => void;
  updateTherapist: (therapist: Therapist) => void;
  deleteTherapist: (id: number) => void;
  updateLocation: (location: Partial<AdminState['location']>) => void;
  updateGallery: (gallery: GalleryImage[]) => void;
  addGalleryImage: (image: GalleryImage) => void;
  deleteGalleryImage: (id: number) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Provider
interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  // Funções auxiliares
  const updateSiteSettings = (settings: Partial<AdminState['siteSettings']>) => {
    dispatch({ type: 'UPDATE_SITE_SETTINGS', payload: settings });
  };

  const updateContent = (section: keyof AdminState['content'], data: any) => {
    dispatch({ type: 'UPDATE_CONTENT', payload: { section, data } });
  };

  const updateTherapists = (therapists: Therapist[]) => {
    dispatch({ type: 'UPDATE_THERAPISTS', payload: therapists });
  };

  const addTherapist = (therapist: Therapist) => {
    dispatch({ type: 'ADD_THERAPIST', payload: therapist });
  };

  const updateTherapist = (therapist: Therapist) => {
    dispatch({ type: 'UPDATE_THERAPIST', payload: therapist });
  };

  const deleteTherapist = (id: number) => {
    dispatch({ type: 'DELETE_THERAPIST', payload: id });
  };

  const updateLocation = (location: Partial<AdminState['location']>) => {
    dispatch({ type: 'UPDATE_LOCATION', payload: location });
  };

  const updateGallery = (gallery: GalleryImage[]) => {
    dispatch({ type: 'UPDATE_GALLERY', payload: gallery });
  };

  const addGalleryImage = (image: GalleryImage) => {
    dispatch({ type: 'ADD_GALLERY_IMAGE', payload: image });
  };

  const deleteGalleryImage = (id: number) => {
    dispatch({ type: 'DELETE_GALLERY_IMAGE', payload: id });
  };

  const value: AdminContextType = {
    state,
    dispatch,
    updateSiteSettings,
    updateContent,
    updateTherapists,
    addTherapist,
    updateTherapist,
    deleteTherapist,
    updateLocation,
    updateGallery,
    addGalleryImage,
    deleteGalleryImage
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

// Hook personalizado
export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

// Exportar tipos para uso em outros arquivos
export type { Therapist, GalleryImage, Schedule, AdminState }; 