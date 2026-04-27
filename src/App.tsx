import React, { Suspense } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Lazy loaded sections
const Hero = React.lazy(() => import('./components/sections/Hero').then(module => ({ default: module.Hero })));
const About = React.lazy(() => import('./components/sections/About').then(module => ({ default: module.About })));
const Services = React.lazy(() => import('./components/sections/Services').then(module => ({ default: module.Services })));
const Portfolio = React.lazy(() => import('./components/sections/Portfolio').then(module => ({ default: module.Portfolio })));
const Contact = React.lazy(() => import('./components/sections/Contact').then(module => ({ default: module.Contact })));

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-0">
        <Suspense fallback={
          // Simple skeleton fallback for Initial Load
          <div className="h-screen w-full flex items-center justify-center bg-light-pure">
            <div className="w-12 h-12 rounded-full border-4 border-light-muted border-t-primary animate-spin" />
          </div>
        }>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
