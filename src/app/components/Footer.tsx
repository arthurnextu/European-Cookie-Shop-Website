import { Instagram, Facebook, Twitter } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl mb-4" style={{ fontWeight: 700 }}>
              crumbl
            </h3>
            <p className="text-gray-400 mb-6">
              {t("footer.tagline")}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>{t("footer.menu.title")}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#menu" className="hover:text-white transition-colors">{t("footer.menu.weekly")}</a></li>
              <li><a href="#saveurs" className="hover:text-white transition-colors">{t("footer.menu.flavors")}</a></li>
              <li><a href="#restauration" className="hover:text-white transition-colors">{t("footer.menu.catering")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.menu.gifts")}</a></li>
            </ul>
          </div>

          {/* À propos */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>{t("footer.about.title")}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.about.story")}</a></li>
              <li><a href="#boutiques" className="hover:text-white transition-colors">{t("footer.about.stores")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.about.careers")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.about.press")}</a></li>
            </ul>
          </div>

          {/* Aide */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>{t("footer.help.title")}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.help.faq")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.help.contact")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.help.delivery")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.help.returns")}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            {t("footer.copyright")}
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              {t("footer.legal")}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t("footer.privacy")}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t("footer.terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}