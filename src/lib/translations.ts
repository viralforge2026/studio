
export type Language = 'FR' | 'EN';

export const translations = {
  FR: {
    common: {
      loading: "Chargement...",
      save: "Enregistrer",
      copy: "Copier",
      generate: "Générer",
      history: "Historique",
      niche: "Votre Niche",
      goal: "Objectif",
      selectNiche: "Sélectionnez une niche",
      selectGoal: "Quel est votre but ?",
      error: "Une erreur est survenue",
    },
    nav: {
      home: "Accueil",
      ideas: "Idées",
      scripts: "Scripts",
      trends: "Trends",
      shop: "Shop",
      dashboard: "Dashboard",
      profile: "Profil TikTok",
      logout: "Déconnexion",
    },
    home: {
      heroTitle: "Scalez votre compte",
      heroSpan: "TikTok",
      heroDesc: "Idées virales, scripts haute-rétention et optimisation Shop. ViralForge est votre studio de croissance tout-en-un.",
      ctaLink: "Lier mon pseudo",
      quickTools: "Outils Rapides",
      statsTitle: "Statistiques TikTok",
      statsDesc: "Renseignez votre pseudo pour voir l'analyse",
      usageTitle: "Consommation",
      upgrade: "Passer en Pro",
    },
    ideas: {
      title: "Générateur d'Idées Virales",
      desc: "Ne manquez plus jamais d'inspiration. L'IA trouve votre prochain buzz.",
      config: "Configuration",
      readyTitle: "Prêt à briller ?",
      readyDesc: "Remplissez le formulaire à gauche pour générer des concepts sur mesure.",
    },
    scripts: {
      title: "Retention Script Studio",
      desc: "Scripts haute-rétention basés sur des hooks psychologiques.",
      concept: "Concept de la vidéo",
      analysis: "Analyse de Rétention",
      framework: "Structure",
      native: "Organique",
      sales: "Vente",
    },
    shop: {
      title: "TikTok Shop Optimizer",
      desc: "Maximisez vos ventes avec des fiches produits et des scripts optimisés.",
      details: "Détails du Produit",
      seo: "Product SEO",
      live: "Script Live",
      conversion: "Outils de Vente",
    },
    trends: {
      title: "Scanner de Tendances",
      desc: "Trouvez ce qui est chaud avant que ça ne perce.",
      hashtags: "Hashtags Tendances",
      sounds: "Sons Viraux",
      opportunities: "Opportunités AI",
    }
  },
  EN: {
    common: {
      loading: "Loading...",
      save: "Save",
      copy: "Copy",
      generate: "Generate",
      history: "History",
      niche: "Your Niche",
      goal: "Goal",
      selectNiche: "Select a niche",
      selectGoal: "What is your goal?",
      error: "An error occurred",
    },
    nav: {
      home: "Home",
      ideas: "Ideas",
      scripts: "Scripts",
      trends: "Trends",
      shop: "Shop",
      dashboard: "Dashboard",
      profile: "TikTok Profile",
      logout: "Logout",
    },
    home: {
      heroTitle: "Scale your",
      heroSpan: "TikTok",
      heroDesc: "Viral ideas, high-retention scripts, and Shop optimization. ViralForge is your all-in-one growth studio.",
      ctaLink: "Link my handle",
      quickTools: "Quick Tools",
      statsTitle: "TikTok Stats",
      statsDesc: "Enter your handle to see analysis",
      usageTitle: "Usage",
      upgrade: "Go Pro",
    },
    ideas: {
      title: "Viral Idea Generator",
      desc: "Never run out of inspiration again. AI finds your next buzz.",
      config: "Configuration",
      readyTitle: "Ready to shine?",
      readyDesc: "Fill in the form on the left to generate tailor-made concepts.",
    },
    scripts: {
      title: "Retention Script Studio",
      desc: "High-converting scripts designed with psychological hooks.",
      concept: "Video Concept",
      analysis: "Retention Analysis",
      framework: "Framework",
      native: "Organic",
      sales: "Sales",
    },
    shop: {
      title: "TikTok Shop Optimizer",
      desc: "Maximize your sales with AI-optimized product listings and scripts.",
      details: "Product Details",
      seo: "Product SEO",
      live: "Live Script",
      conversion: "Conversion Tools",
    },
    trends: {
      title: "Trend Scanner",
      desc: "Find what's hot before it peaks. Real-time scanning.",
      hashtags: "Trending Hashtags",
      sounds: "Viral Sounds",
      opportunities: "AI Opportunities",
    }
  }
};

export const NICHES = [
  { FR: "Beauté & Soins", EN: "Beauty & Skincare" },
  { FR: "Gaming", EN: "Gaming" },
  { FR: "Tech & Gadgets", EN: "Tech & Gadgets" },
  { FR: "Cuisine & Recettes", EN: "Cooking & Recipes" },
  { FR: "Mode & Lifestyle", EN: "Fashion & Lifestyle" },
  { FR: "Fitness & Sport", EN: "Fitness & Sports" },
  { FR: "Voyage", EN: "Travel" },
  { FR: "Business", EN: "Business" },
  { FR: "Humour", EN: "Humor" },
  { FR: "Éducation", EN: "Education" }
];

export const GOALS = [
  { FR: "Faire des vues", EN: "Get views" },
  { FR: "Générer des likes", EN: "Get likes" },
  { FR: "Gagner des abonnés", EN: "Gain followers" },
  { FR: "Vendre sur Shop", EN: "Sell on Shop" },
  { FR: "Marque personnelle", EN: "Personal brand" }
];
