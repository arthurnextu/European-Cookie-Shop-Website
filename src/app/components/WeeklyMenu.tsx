import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";

interface Cookie {
  id: number;
  nameKey: string;
  descKey: string;
  image: string;
  isNew?: boolean;
}

const cookies: Cookie[] = [
  {
    id: 1,
    nameKey: "cookie.1.name",
    descKey: "cookie.1.desc",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjaGlwJTIwY29va2llc3xlbnwxfHx8fDE3NjU5NjE2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    isNew: true,
  },
  {
    id: 2,
    nameKey: "cookie.2.name",
    descKey: "cookie.2.desc",
    image: "https://images.unsplash.com/photo-1556107037-8297b4d95345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZnJvc3RlZCUyMGNvb2tpZXN8ZW58MXx8fHwxNzY1OTYxNjEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    isNew: true,
  },
  {
    id: 3,
    nameKey: "cookie.3.name",
    descKey: "cookie.3.desc",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjaGlwJTIwY29va2llc3xlbnwxfHx8fDE3NjU5NjE2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    nameKey: "cookie.4.name",
    descKey: "cookie.4.desc",
    image: "https://images.unsplash.com/photo-1762754104628-cb53c14d79b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBjb29raWVzJTIwYXNzb3J0bWVudHxlbnwxfHx8fDE3NjU5NjE2MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    nameKey: "cookie.5.name",
    descKey: "cookie.5.desc",
    image: "https://images.unsplash.com/photo-1556107037-8297b4d95345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZnJvc3RlZCUyMGNvb2tpZXN8ZW58MXx8fHwxNzY1OTYxNjEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    nameKey: "cookie.6.name",
    descKey: "cookie.6.desc",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjaGlwJTIwY29va2llc3xlbnwxfHx8fDE3NjU5NjE2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function WeeklyMenu() {
  const { t } = useLanguage();

  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-accent rounded-full mb-4">
            <span className="text-sm text-primary" style={{ fontWeight: 600 }}>
              {t("menu.badge")}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-4" style={{ fontWeight: 800 }}>
            {t("menu.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("menu.subtitle")}
          </p>
        </motion.div>

        {/* Cookie Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cookies.map((cookie, index) => (
            <motion.div
              key={cookie.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-4 bg-accent">
                <ImageWithFallback
                  src={cookie.image}
                  alt={t(cookie.nameKey)}
                  className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {cookie.isNew && (
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full" style={{ fontSize: '12px', fontWeight: 600 }}>
                    {t("menu.new")}
                  </div>
                )}
              </div>
              <h3 className="text-2xl mb-2" style={{ fontWeight: 700 }}>
                {t(cookie.nameKey)}
              </h3>
              <p className="text-muted-foreground mb-4">
                {t(cookie.descKey)}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl" style={{ fontWeight: 700 }}>4,50€</span>
                <button className="px-6 py-2 bg-foreground text-white rounded-full hover:bg-primary transition-colors">
                  {t("menu.add")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button className="px-10 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:scale-105" style={{ fontWeight: 600 }}>
            {t("menu.cta")}
          </button>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("menu.pricing")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}