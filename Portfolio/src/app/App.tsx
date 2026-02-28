import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Research } from "./components/Research";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";


export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Research />
      <Contact />
      <Footer /> 
    </div>
  );
}

