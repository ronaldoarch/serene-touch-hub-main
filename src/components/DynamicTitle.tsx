import { useEffect } from "react";
import { useAdmin } from "@/contexts/AdminContext";

export const DynamicTitle = () => {
  const { state } = useAdmin();

  useEffect(() => {
    // Atualizar o título da página
    document.title = state.siteSettings.siteTitle;
    
    // Atualizar meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', state.siteSettings.siteDescription);
    }
    
    // Atualizar og:title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', state.siteSettings.ogTitle);
    }
    
    // Atualizar og:description
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', state.siteSettings.ogDescription);
    }
    
    // Atualizar twitter:site
    const twitterSite = document.querySelector('meta[name="twitter:site"]');
    if (twitterSite) {
      twitterSite.setAttribute('content', state.siteSettings.twitterHandle);
    }
  }, [state.siteSettings]);

  return null; // Este componente não renderiza nada
}; 