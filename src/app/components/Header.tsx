import { Menu, ShoppingCart, Globe } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { useState } from "react";

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl tracking-tight" style={{ fontWeight: 700 }}>
              <span className="text-primary">crumbl</span>
            </h1>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="hover:text-primary transition-colors">
              {t("nav.menu")}
            </a>
            <a href="#saveurs" className="hover:text-primary transition-colors">
              {t("nav.flavors")}
            </a>
            <a href="#restauration" className="hover:text-primary transition-colors">
              {t("nav.catering")}
            </a>
            <a href="#boutiques" className="hover:text-primary transition-colors">
              {t("nav.stores")}
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center space-x-2 px-3 py-2 hover:text-primary transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline text-sm">{language === "fr" ? "FR" : "NL"}</span>
              </button>
              
              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-border py-2 z-50">
                  <button
                    onClick={() => {
                      setLanguage("fr");
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-accent transition-colors ${
                      language === "fr" ? "bg-accent text-primary" : ""
                    }`}
                  >
                    🇫🇷 Français
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("nl");
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-accent transition-colors ${
                      language === "nl" ? "bg-accent text-primary" : ""
                    }`}
                  >
                    🇳🇱 Nederlands
                  </button>
                </div>
              )}
            </div>

            <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all">
              {t("nav.order")}
            </button>
            <button className="p-2 hover:text-primary transition-colors relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center" style={{ fontSize: '12px' }}>
                0
              </span>
            </button>
            <button className="md:hidden p-2 hover:text-primary transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}