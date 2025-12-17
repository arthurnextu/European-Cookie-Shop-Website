import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "fr" | "nl";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Header
    "nav.menu": "Menu",
    "nav.flavors": "Nos Saveurs",
    "nav.catering": "Restauration",
    "nav.stores": "Boutiques",
    "nav.order": "Commander",
    
    // Hero
    "hero.badge": "✨ Nouvelle gamme disponible",
    "hero.title.line1": "Des cookies",
    "hero.title.line2": "extraordinaires",
    "hero.title.line3": "chaque semaine",
    "hero.subtitle": "Découvrez nos 6 saveurs hebdomadaires, préparées avec des ingrédients premium et beaucoup d'amour.",
    "hero.cta.order": "Commander maintenant",
    "hero.cta.menu": "Voir le menu",
    "hero.badge.count": "Saveurs",
    "hero.badge.perweek": "par semaine",
    
    // Weekly Menu
    "menu.badge": "Semaine du 17-23 Décembre",
    "menu.title": "Menu de la semaine",
    "menu.subtitle": "6 nouvelles saveurs chaque semaine. Précommandez dès maintenant pour ne rien manquer.",
    "menu.new": "NOUVEAU",
    "menu.add": "Ajouter",
    "menu.cta": "Commander une boîte de 6",
    "menu.pricing": "Boîte de 6 cookies - 24€ • Boîte de 12 cookies - 45€",
    
    // Cookies
    "cookie.1.name": "Chocolat Noir Fleur de Sel",
    "cookie.1.desc": "Chocolat noir 70% de Madagascar avec une touche de fleur de sel de Guérande",
    "cookie.2.name": "Fraise Rose",
    "cookie.2.desc": "Cookie moelleux à la fraise française avec glaçage rose et morceaux de fraise",
    "cookie.3.name": "Caramel Beurre Salé",
    "cookie.3.desc": "Caramel au beurre salé de Bretagne avec éclats de noisettes",
    "cookie.4.name": "Pistache d'Italie",
    "cookie.4.desc": "Pâte de pistache sicilienne pure avec morceaux croquants",
    "cookie.5.name": "Chocolat Blanc Framboise",
    "cookie.5.desc": "Chocolat blanc belge avec framboises lyophilisées",
    "cookie.6.name": "Triple Chocolat",
    "cookie.6.desc": "Chocolat noir, au lait et blanc pour les puristes",
    
    // About
    "about.title": "Pourquoi nous choisir ?",
    "about.subtitle": "Cookie Délice révolutionne l'expérience du cookie en Europe avec des saveurs audacieuses et une qualité incomparable.",
    "about.feature1.title": "Fait avec amour",
    "about.feature1.desc": "Chaque cookie est préparé avec soin par nos artisans pâtissiers",
    "about.feature2.title": "Ingrédients premium",
    "about.feature2.desc": "Nous utilisons uniquement des ingrédients de première qualité",
    "about.feature3.title": "Toujours frais",
    "about.feature3.desc": "Préparés quotidiennement dans nos boutiques européennes",
    
    // Catering
    "catering.badge": "Catering & Événements",
    "catering.title": "Des cookies pour vos événements",
    "catering.subtitle": "Mariages, anniversaires, événements d'entreprise... Nous créons des expériences inoubliables avec nos cookies signature.",
    "catering.feature1.title": "Commandes personnalisées",
    "catering.feature1.desc": "Choisissez vos saveurs préférées",
    "catering.feature2.title": "Livraison gratuite",
    "catering.feature2.desc": "Pour les commandes de plus de 100€",
    "catering.feature3.title": "Emballage premium",
    "catering.feature3.desc": "Parfait pour offrir",
    "catering.cta": "Demander un devis",
    
    // Locations
    "locations.title": "Nos boutiques en Europe",
    "locations.subtitle": "Visitez-nous dans l'une de nos boutiques pour découvrir nos cookies fraîchement préparés.",
    "locations.cta": "Voir sur la carte",
    "locations.coming": "Bientôt disponibles à Madrid, Berlin, et Milan",
    
    // Footer
    "footer.tagline": "Les meilleurs cookies artisanaux d'Europe, préparés avec amour chaque jour.",
    "footer.menu.title": "Menu",
    "footer.menu.weekly": "Menu Hebdomadaire",
    "footer.menu.flavors": "Toutes nos saveurs",
    "footer.menu.catering": "Catering",
    "footer.menu.gifts": "Cartes cadeaux",
    "footer.about.title": "À propos",
    "footer.about.story": "Notre histoire",
    "footer.about.stores": "Nos boutiques",
    "footer.about.careers": "Carrières",
    "footer.about.press": "Presse",
    "footer.help.title": "Aide",
    "footer.help.faq": "FAQ",
    "footer.help.contact": "Contact",
    "footer.help.delivery": "Livraison",
    "footer.help.returns": "Retours",
    "footer.copyright": "© 2024 Cookie Délice. Tous droits réservés.",
    "footer.legal": "Mentions légales",
    "footer.privacy": "Confidentialité",
    "footer.terms": "Conditions",
  },
  nl: {
    // Header
    "nav.menu": "Menu",
    "nav.flavors": "Onze Smaken",
    "nav.catering": "Catering",
    "nav.stores": "Winkels",
    "nav.order": "Bestellen",
    
    // Hero
    "hero.badge": "✨ Nieuwe reeks beschikbaar",
    "hero.title.line1": "Buitengewone",
    "hero.title.line2": "cookies",
    "hero.title.line3": "elke week",
    "hero.subtitle": "Ontdek onze 6 wekelijkse smaken, bereid met premium ingrediënten en veel liefde.",
    "hero.cta.order": "Nu bestellen",
    "hero.cta.menu": "Bekijk menu",
    "hero.badge.count": "Smaken",
    "hero.badge.perweek": "per week",
    
    // Weekly Menu
    "menu.badge": "Week van 17-23 December",
    "menu.title": "Menu van de week",
    "menu.subtitle": "6 nieuwe smaken elke week. Bestel vooraf om niets te missen.",
    "menu.new": "NIEUW",
    "menu.add": "Toevoegen",
    "menu.cta": "Bestel een doos van 6",
    "menu.pricing": "Doos van 6 cookies - 24€ • Doos van 12 cookies - 45€",
    
    // Cookies
    "cookie.1.name": "Pure Chocolade Zeezout",
    "cookie.1.desc": "70% pure chocolade uit Madagascar met een vleugje Guérande zeezout",
    "cookie.2.name": "Roze Aardbei",
    "cookie.2.desc": "Zachte Franse aardbei cookie met roze glazuur en aardbeienstukjes",
    "cookie.3.name": "Gezouten Karamel",
    "cookie.3.desc": "Gezouten boterkaramel uit Bretagne met hazelnootstukjes",
    "cookie.4.name": "Italiaanse Pistache",
    "cookie.4.desc": "Pure Siciliaanse pistachepasta met knapperige stukjes",
    "cookie.5.name": "Witte Chocolade Framboos",
    "cookie.5.desc": "Belgische witte chocolade met gevriesdroogde frambozen",
    "cookie.6.name": "Triple Chocolade",
    "cookie.6.desc": "Pure, melk- en witte chocolade voor de puristen",
    
    // About
    "about.title": "Waarom voor ons kiezen?",
    "about.subtitle": "Cookie Délice revolutioneert de cookie-ervaring in Europa met gedurfde smaken en ongeëvenaarde kwaliteit.",
    "about.feature1.title": "Met liefde gemaakt",
    "about.feature1.desc": "Elke cookie wordt met zorg bereid door onze ambachtelijke banketbakkers",
    "about.feature2.title": "Premium ingrediënten",
    "about.feature2.desc": "We gebruiken alleen ingrediënten van de hoogste kwaliteit",
    "about.feature3.title": "Altijd vers",
    "about.feature3.desc": "Dagelijks bereid in onze Europese winkels",
    
    // Catering
    "catering.badge": "Catering & Evenementen",
    "catering.title": "Cookies voor uw evenementen",
    "catering.subtitle": "Bruiloften, verjaardagen, bedrijfsevenementen... We creëren onvergetelijke ervaringen met onze signature cookies.",
    "catering.feature1.title": "Gepersonaliseerde bestellingen",
    "catering.feature1.desc": "Kies uw favoriete smaken",
    "catering.feature2.title": "Gratis levering",
    "catering.feature2.desc": "Voor bestellingen boven 100€",
    "catering.feature3.title": "Premium verpakking",
    "catering.feature3.desc": "Perfect om cadeau te geven",
    "catering.cta": "Vraag een offerte aan",
    
    // Locations
    "locations.title": "Onze winkels in Europa",
    "locations.subtitle": "Bezoek ons in een van onze winkels om onze vers bereide cookies te ontdekken.",
    "locations.cta": "Bekijk op kaart",
    "locations.coming": "Binnenkort beschikbaar in Madrid, Berlijn en Milaan",
    
    // Footer
    "footer.tagline": "De beste ambachtelijke cookies van Europa, elke dag met liefde bereid.",
    "footer.menu.title": "Menu",
    "footer.menu.weekly": "Weekmenu",
    "footer.menu.flavors": "Alle smaken",
    "footer.menu.catering": "Catering",
    "footer.menu.gifts": "Cadeaubonnen",
    "footer.about.title": "Over ons",
    "footer.about.story": "Ons verhaal",
    "footer.about.stores": "Onze winkels",
    "footer.about.careers": "Carrières",
    "footer.about.press": "Pers",
    "footer.help.title": "Hulp",
    "footer.help.faq": "FAQ",
    "footer.help.contact": "Contact",
    "footer.help.delivery": "Levering",
    "footer.help.returns": "Retourneren",
    "footer.copyright": "© 2024 Cookie Délice. Alle rechten voorbehouden.",
    "footer.legal": "Juridische vermeldingen",
    "footer.privacy": "Privacy",
    "footer.terms": "Voorwaarden",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
