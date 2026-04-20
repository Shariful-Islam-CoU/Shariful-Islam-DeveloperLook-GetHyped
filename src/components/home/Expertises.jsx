import React, { useRef } from 'react';
import { useGSAP } from '../../hooks/useGSAP';
import Button from '../ui/Button';

const Expertises = () => {
  const containerRef = useRef(null);
  
  useGSAP(() => {
    if (!window.gsap || !window.ScrollTrigger) return;

    const slides = window.gsap.utils.toArray('.expertise-slide');
    
    slides.forEach((slide, index) => {
      if (index < slides.length - 1) {
        const content = slide.querySelector('.expertise-wrap');
        
        window.gsap.to(content, {
          rotationX: -20, 
          scale: 0.9,
          opacity: 0.5,
          transformOrigin: "bottom center", 
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            start: 'top top', 
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          }
        });
      }
    });

    return () => {
      window.ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const expertises = [
    { title: 'Social strategy', number: '01', color: 'white', video: 'https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4', subtitle: 'Slimme strategie. Sterke start.', description: 'We duiken diep in jouw merk, doelgroep en doelen...', link: '/expertises/social-strategie' },
    { title: 'Content creation', number: '02', color: 'pink', video: 'https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4', subtitle: 'Content die opvalt en raakt.', description: 'We maken content die opvalt. Blijft hangen...', link: '/expertises/content-creatie' },
    { title: 'Activation', number: '03', color: 'green', video: 'https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4', subtitle: 'Zichtbaar waar en wanneer het telt.', description: 'De juiste content verdient het om gezien te worden...', link: '/expertises/activatie' },
    { title: 'Data', number: '04', color: 'blue', video: 'https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4', subtitle: 'Inzichten die impact maken.', description: 'We duiken in de cijfers om te snappen wat écht werkt...', link: '/expertises/data' }
  ];

  const colorClasses = {
    white: 'bg-white',
    pink: 'bg-[#FCB8FA]',
    green: 'bg-[#33C791]',
    blue: 'bg-[#0D8DFF]'
  };

  return (
    <section ref={containerRef} className="px-4 md:px-8 pb-12 md:pb-24 relative">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col">
          {expertises.map((exp, idx) => (
            <div 
              key={idx} 
              className="expertise-slide lg:sticky lg:top-0 lg:h-screen flex items-center justify-center py-8 lg:py-0"
              style={{ perspective: '1000px' }} 
            >
              <div className={`expertise-wrap w-full ${colorClasses[exp.color]} rounded-2xl lg:rounded-3xl p-4 md:p-8 shadow-2xl flex flex-col lg:flex-row relative overflow-hidden`}>
                
                <div className="flex flex-col justify-between items-start mb-4 md:mb-6 w-full lg:w-1/2">
                  <div className={`text-xs md:text-sm text-black uppercase tracking-wide font-semibold rounded-lg ${idx === 0 ? "bg-[#EAE4D8]" : "bg-white/50"} p-2`}>
                    Expertise
                  </div>
                  <h2 className="text-3xl md:text-5xl lg:text-7xl mt-2 font-semibold">{exp.title}</h2>
                  <div className='w-full md:w-80 mt-4'>
                    <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">{exp.subtitle}</h3>
                    <p className="mb-4 md:mb-6 font-medium text-sm md:text-base">{exp.description}</p>

                  <Button
                    text={`Meer over ${exp.title.toLowerCase()}`} 
                    textColor={exp.number === "01" ? "#ffffff" :"#161616"} 
                    background={exp.number === "01" ? "#FA5424" : "#ffffff"} 
                    iconBackground={"#161616"} 
                    iconText={"→"}
                    iconTextColor={"#ffffff"}
                    variant="primary"
                  />
                  </div>
                </div>

                <div className='flex flex-1 justify-center lg:justify-end items-center gap-4 md:gap-8 mt-4 lg:mt-0'>
                  <div className="font-bold text-black/10 text-5xl md:text-7xl lg:text-[8rem] absolute right-4 lg:right-10 top-2 lg:-top-6 select-none">
                    {exp.number}
                  </div>
                  <div className="w-[180px] md:w-[240px] h-[250px] md:h-[350px] mt-8 md:mt-12 border-4 md:border-8 border-[#FA5424] rounded-2xl rotate-[3deg] z-10 overflow-hidden shadow-xl">
                    <video muted loop playsInline autoPlay src={exp.video} className="h-full w-full object-cover" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertises;