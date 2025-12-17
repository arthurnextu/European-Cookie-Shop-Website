import { LanguageProvider } from "./context/LanguageContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WeeklyMenu } from "./components/WeeklyMenu";
import { AboutSection } from "./components/AboutSection";
import { CateringSection } from "./components/CateringSection";
import { LocationsSection } from "./components/LocationsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <WeeklyMenu />
        <AboutSection />
        <CateringSection />
        <LocationsSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
}