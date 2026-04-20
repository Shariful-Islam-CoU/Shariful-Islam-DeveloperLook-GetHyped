import React, { useEffect, useState } from 'react';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Intro from './components/home/Intro';
import Expertises from './components/home/Expertises';
import SelectedWork from './components/home/SelectedWork';
import Clients from './components/home/Clients';
import { useModal } from './hooks/useModal';
import { useVideoPlayback } from './hooks/useVideoPlayback';
import { useMouseTrail } from './hooks/useMouseTrail';
import './styles/globals.css'

const App = () => {
  const [gsapLoaded, setGsapLoaded] = useState(false);
  
  useVideoPlayback();
  useMouseTrail();

  useEffect(() => {
    if (window.gsap) {
      setGsapLoaded(true);
      return;
    }

    const loadGSAP = async () => {
      const gsapScript = document.createElement('script');
      gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
      document.head.appendChild(gsapScript);
      
      await new Promise(resolve => { gsapScript.onload = resolve; });
      
      const observerScript = document.createElement('script');
      observerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Observer.min.js';
      document.head.appendChild(observerScript);
      
      await new Promise(resolve => { observerScript.onload = resolve; });
      
      setGsapLoaded(true);
    };

    loadGSAP();
  }, []);

  return (
    <div className="page-wrapper">
      <Navigation />
      
      <main className="pt-20">
        <Hero />
        <Intro />
        <Expertises />
        <SelectedWork />
        <Clients />
      </main>
      <div className='h-[1px] bg-[#ABA7A1] m-8'/>
      <Footer  />
      

      

    </div>
  );
};

export default App;