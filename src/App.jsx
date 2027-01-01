import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Education, Hero, Navbar, Tech, Works, StarsCanvas, ThemeCustomizer, ScrollProgress, Certificates } from "./components";
import Footer from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <ScrollProgress />
        <ThemeCustomizer />
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Education />
        <Tech />
        <Works />
        <Certificates />
        <div className='relative z-0'>
          <Contact />

          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
