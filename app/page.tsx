import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Members from "./components/Members";
import Project from "./components/Project";
import Vehicule from "./components/Vehicule";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
    
      
      {/* Hero Section - Placeholder for demonstration */}
      <section id="accueil" className="pt-22 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="w-fullmx-auto">
         <Hero/> 
        </div>
      </section>

      {/* Placeholder sections */}
      <section id="projet" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <Project />
        </div>
      </section>

      <section id="vehicules" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Vehicule />
        </div>
      </section>

      <section id="membres" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Members />
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Contact />
        </div>
      </section>
    </div>
  );
}
