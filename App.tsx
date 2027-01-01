import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechTicker from './components/TechTicker';
import About from './components/About';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import { LanguageProvider } from './context/LanguageContext';

// Composant pour la page d'accueil (Landing Page)
const LandingPage = () => {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <ScrollReveal yOffset={30} delay={0.05}>
          <TechTicker />
        </ScrollReveal>
        <ScrollReveal yOffset={45} delay={0.05}>
          <About />
        </ScrollReveal>
        <ScrollReveal yOffset={45} delay={0.05}>
          <Certifications />
        </ScrollReveal>
        <ScrollReveal yOffset={45} delay={0.05}>
          <Skills />
        </ScrollReveal>
        <ScrollReveal yOffset={45} delay={0.05}>
          <Projects />
        </ScrollReveal>
        <ScrollReveal yOffset={45} delay={0.05}>
          <Contact />
        </ScrollReveal>
      </main>
      <ScrollReveal yOffset={35} delay={0.05}>
        <Footer />
      </ScrollReveal>
    </>
  );
};

function App() {
  return (
    <LanguageProvider>
      <div className="bg-[#0B0D10] text-[#F7F7F5] min-h-screen font-sans selection:bg-[#C8FF3D] selection:text-[#0B0D10]">
        <HashRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/projects" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </div>
    </LanguageProvider>
  );
}

export default App;

