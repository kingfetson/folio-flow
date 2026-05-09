import React from 'react';
import { Toaster } from 'sonner';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Documents from './components/Documents';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen text-gray-200 selection:bg-purple-500/30 selection:text-white scroll-smooth">
      <Toaster position="top-right" expand={true} richColors />
      <Background />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Documents />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default App;