import { motion } from "motion/react";
import { MapPin, Clock, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const locations = [
  {
    city: "Paris",
    address: "45 Avenue des Champs-Élysées",
    zipCode: "75008 Paris",
    hours: "9h - 22h",
    phone: "+33 1 23 45 67 89",
  },
  {
    city: "Lyon",
    address: "12 Place Bellecour",
    zipCode: "69002 Lyon",
    hours: "9h - 21h",
    phone: "+33 4 78 90 12 34",
  },
  {
    city: "Bruxelles",
    address: "78 Avenue Louise",
    zipCode: "1050 Bruxelles",
    hours: "9h - 21h",
    phone: "+32 2 345 67 89",
  },
  {
    city: "Amsterdam",
    address: "23 P.C. Hooftstraat",
    zipCode: "1071 BL Amsterdam",
    hours: "10h - 22h",
    phone: "+31 20 123 45 67",
  },
];

export function LocationsSection() {
  const { t } = useLanguage();

  return (
    <section id="boutiques" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6" style={{ fontWeight: 800 }}>
            {t("locations.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("locations.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl mb-4" style={{ fontWeight: 700 }}>
                {location.city}
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <div>
                    <p>{location.address}</p>
                    <p className="text-muted-foreground">{location.zipCode}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-primary mr-2 flex-shrink-0" />
                  <p>{location.hours}</p>
                </div>
                
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-2 flex-shrink-0" />
                  <p>{location.phone}</p>
                </div>
              </div>

              <button className="w-full mt-6 px-4 py-2 border-2 border-foreground rounded-full hover:bg-foreground hover:text-white transition-all" style={{ fontWeight: 600 }}>
                {t("locations.cta")}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            {t("locations.coming")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}