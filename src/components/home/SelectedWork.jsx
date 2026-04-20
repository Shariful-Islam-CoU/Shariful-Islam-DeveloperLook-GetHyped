import React, { useRef } from 'react';
import { useGSAP } from '../../hooks/useGSAP';

const SelectedWork = () => {
  const workRef = useRef(null);
  
  useGSAP(() => {
    if (!window.gsap || !window.ScrollTrigger || !workRef.current) return;
    
    if (window.innerWidth > 768) {
      const items = workRef.current.querySelectorAll(".sw-item");
      items.forEach((item, index) => {
        const speed = (index + 1) * 60; 
        window.gsap.to(item, {
          y: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: workRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });
    }
  }, []);

  const workItems = [
    {
      title: 'Van nul naar vol, binnen 3 weken',
      brand: 'Bullit',
      video: 'https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4',
      thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif',
      borderColor: 'border-[#FA5424]',
      badgeColor: 'bg-[#FA5424]',
      marginTop: 'mt-0',
      link: '/work/bullit'
    },
    {
      title: 'Zacht in smaak, sterk in beeld',
      brand: 'Roasta',
      video: 'https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4',
      thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif',
      borderColor: 'border-[#0D8DFF]',
      badgeColor: 'bg-[#0D8DFF]',
      marginTop: 'md:-mt-[80px]', 
      link: '/work/roasta'
    },
    {
      title: 'Content die écht smaakt (en raakt)',
      brand: 'Loco',
      video: 'https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4',
      thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif',
      borderColor: 'border-[#33C791]',
      badgeColor: 'bg-[#33C791]',
      marginTop: 'md:-mt-[160px]', 
      link: '/work/loco-loco'
    }
  ];

  return (
    <section ref={workRef} className="py-12 md:py-24 bg-[#F8F5F0]">
      <div className="px-4 md:px-8 max-w-[1400px] mx-auto">
        
        <div className="mb-12 md:mb-24 flex flex-col md:flex-row justify-between items-start gap-6 md:gap-8">
          <div className="max-w-full md:max-w-[550px] md:ml-20">
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6">Content dat scoort.</h2>
            <p className="text-base md:text-xl lg:text-2xl font-semibold leading-snug text-black">
              Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. 
              Met creatieve content die werkt en het verschil maakt.
            </p>
            <button className="group mt-6 md:mt-8 border-2 border-black flex flex-row items-center bg-white px-4 md:px-5 py-2 rounded-xl transition-all hover:-rotate-3 hover:scale-105">
              <span className="font-bold text-sm mr-3">Bekijk al ons werk</span>
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black text-white">→</div>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-20 items-start">
          {workItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`sw-item relative w-full aspect-[3/4.2] rounded-2xl md:rounded-[2rem] border-4 md:border-[8px] ${item.borderColor} overflow-hidden shadow-xl md:shadow-2xl group cursor-pointer ${item.marginTop}`}
            >
              <a href={item.link} className="block w-full h-full relative">
                
                <img src={item.thumb} alt={item.brand} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <video muted loop playsInline autoPlay src={item.video} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div 
                  className={`absolute m-3 md:m-4 rounded-2xl md:rounded-3xl bottom-0 left-0 right-0 ${item.badgeColor} p-4 md:p-8 pt-8 md:pt-12 transform transition-transform duration-500 group-hover:translate-y-[-5px]`}
                  style={{ 
                    clipPath: 'polygon(0 25%, 100% 0, 100% 100%, 0 100%)'
                  }}
                >
                  <div className="absolute top-3 md:top-4 right-4 md:right-6 w-8 md:w-10 h-8 md:h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:rotate-45">
                    <span className="text-black font-bold text-lg md:text-xl">↗</span>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-white text-base md:text-lg lg:text-xl font-extrabold leading-tight mb-2 md:mb-4 pr-8 md:pr-10">
                      {item.title}
                    </h3>
                    
                    <div className="inline-block px-3 md:px-4 bg-white/20 backdrop-blur-md rounded-lg text-white tracking-widest text-sm md:text-base">
                      {item.brand}
                    </div>
                  </div>
                </div>

              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;