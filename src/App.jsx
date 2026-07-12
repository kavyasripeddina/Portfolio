import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MouseFollower from './components/MouseFollower';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Workshops from './sections/Workshops';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Education from './sections/Education';
import Services from './sections/Services';
import Contact from './sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
  };

  // If loading screen is active, show preloader
  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} />;
  }

  // Simple state router: if we are at any path other than root or empty, render 404 page
  const is404 = currentPath !== '/' && currentPath !== '' && !currentPath.endsWith('index.html');

  if (is404) {
    return (
      <>
        <MouseFollower />
        <NotFound onReturn={handleReturnHome} />
      </>
    );
  }

  return (
    <div className="relative min-h-screen transition-colors duration-300">
      {/* Scroll progress and Mouse glowing items */}
      <ScrollProgress />
      <MouseFollower />

      {/* Nav header */}
      <Navbar />

      {/* Main sections layout */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Workshops />
        <Projects />
        <Certifications />
        <Education />
        <Services />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />
    </div>
  );
}

export default App;
