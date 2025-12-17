import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-accent">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-secondary rounded-full mb-6">
              <span className="text-sm" style={{ fontWeight: 600 }}>
                {t("hero.badge")}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl mb-6" style={{ fontWeight: 800, lineHeight: 1.1 }}>
              {t("hero.title.line1")}<br />
              <span className="text-primary">{t("hero.title.line2")}</span><br />
              {t("hero.title.line3")}
            </h1>
            <p className="text-xl mb-8 text-muted-foreground">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:scale-105" style={{ fontWeight: 600 }}>
                {t("hero.cta.order")}
              </button>
              <button className="px-8 py-4 bg-white border-2 border-foreground rounded-full hover:bg-foreground hover:text-white transition-all" style={{ fontWeight: 600 }}>
                {t("hero.cta.menu")}
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjaGlwJTIwY29va2llc3xlbnwxfHx8fDE3NjU5NjE2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cookies délicieux"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6"
            >
              <div className="text-center">
                <div className="text-4xl mb-2" style={{ fontWeight: 800 }}>6</div>
                <div className="text-sm text-muted-foreground">{t("hero.badge.count")}<br/>{t("hero.badge.perweek")}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}