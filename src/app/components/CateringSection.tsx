import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";

export function CateringSection() {
  const { t } = useLanguage();

  return (
    <section id="restauration" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1722239310662-84a950cfa62d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWUlMjBib3glMjBkZWxpdmVyeXxlbnwxfHx8fDE3NjU5NjE2MTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Catering Cookie Délice"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <div className="inline-block px-4 py-2 bg-accent rounded-full mb-6">
              <span className="text-sm text-primary" style={{ fontWeight: 600 }}>
                {t("catering.badge")}
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl mb-6" style={{ fontWeight: 800 }}>
              {t("catering.title")}
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              {t("catering.subtitle")}
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary" style={{ fontWeight: 700 }}>✓</span>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>{t("catering.feature1.title")}</h4>
                  <p className="text-muted-foreground">{t("catering.feature1.desc")}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary" style={{ fontWeight: 700 }}>✓</span>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>{t("catering.feature2.title")}</h4>
                  <p className="text-muted-foreground">{t("catering.feature2.desc")}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary" style={{ fontWeight: 700 }}>✓</span>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>{t("catering.feature3.title")}</h4>
                  <p className="text-muted-foreground">{t("catering.feature3.desc")}</p>
                </div>
              </div>
            </div>

            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:scale-105" style={{ fontWeight: 600 }}>
              {t("catering.cta")}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}