import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { TubesCursor } from './components/ui/tube-cursor';

function App() {
  return (
    <div className="min-h-screen font-sans w-full relative">
      <TubesCursor 
        initialColors={["#A855F7", "#3B82F6", "#030014"]}
        lightColors={["#ffffff", "#A855F7", "#3B82F6", "#ff008a"]}
        lightIntensity={100}
        enableRandomizeOnClick={false} 
      />
      <div className="relative z-10">
        <Navbar />
        <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      </div>
    </div>
  );
}

export default App;
