import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import ProblemSolution from '../components/ProblemSolution';
import SolutionBuilder from '../components/SolutionBuilder';
import Roadmap from '../components/Roadmap';
import Footer from '../components/Footer';

function Home() {
  // Handle hash scrolling after navigation
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="bg-dark-bg min-h-screen text-white font-sans selection:bg-primary-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <ProblemSolution />
        <SolutionBuilder />
        <Roadmap />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
