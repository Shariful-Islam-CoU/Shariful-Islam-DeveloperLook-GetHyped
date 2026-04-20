import React, { useRef, useEffect } from 'react';

const Hero = () => {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  
  useEffect(() => {
    if (!heroRef.current) return;
    
    const container = heroRef.current.querySelector('.hero-cards-container');
    if (!container) return;
    
    const cards = cardsRef.current;
    const cardsLength = cards.length;
    
    // Store original random transforms for each card
    const originalTransforms = [];
    
    // Apply random initial tilts to all cards
    cards.forEach((card, idx) => {
      if (!card) return;
      const rotate = (Math.random() - 0.5) * 20;
      const xPercent = (Math.random() - 0.5) * 12;
      const yPercent = (Math.random() - 0.5) * 20;
      
      originalTransforms[idx] = { rotate, xPercent, yPercent };
      
      card.style.transform = `rotate(${rotate}deg) translate(${xPercent}px, ${yPercent}px)`;
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      card.style.zIndex = cardsLength - idx;
    });
    
    // Handle card hover
    const handleCardEnter = (index) => {
      cards.forEach((card, idx) => {
        if (!card) return;
        
        if (idx === index) {
          // Straighten the hovered card
          card.style.transform = 'rotate(0deg) translate(0px, 0px) scale(1.08)';
          card.style.zIndex = '100';
        } else {
          // Move other cards away
          const direction = idx > index ? 1 : -1;
          const distance = Math.abs(idx - index);
          const offset = 40 / distance;
          const rotateOffset = direction * 10 / distance;
          
          card.style.transform = `rotate(${rotateOffset}deg) translate(${direction * offset}px, 0px) scale(0.92)`;
          card.style.zIndex = cardsLength - idx;
        }
      });
    };
    
    // Reset all cards
    const handleCardLeave = () => {
      cards.forEach((card, idx) => {
        if (!card) return;
        const orig = originalTransforms[idx];
        card.style.transform = `rotate(${orig.rotate}deg) translate(${orig.xPercent}px, ${orig.yPercent}px) scale(1)`;
        card.style.zIndex = cardsLength - idx;
      });
    };
    
    // Add event listeners to each card
    cards.forEach((card, idx) => {
      if (!card) return;
      card.addEventListener('mouseenter', () => handleCardEnter(idx));
    });
    
    container.addEventListener('mouseleave', handleCardLeave);
    
    return () => {
      cards.forEach((card, idx) => {
        if (!card) return;
        card.removeEventListener('mouseenter', () => handleCardEnter(idx));
      });
      container.removeEventListener('mouseleave', handleCardLeave);
    };
  }, []);

  const cardsData = [
    { 
      type: 'stat', 
      title: '10M+', 
      subtitle: 'Organische views', 
      description: 'Groei door slimme content', 
      color: 'blue' 
    },
    { 
      type: 'video', 
      src: 'https://gethyped.b-cdn.net/Salontopper/Loop%20Salontopper.mp4', 
      thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/69c40296636e683096701cda_video-thumb-01.avif' 
    },
    { 
      type: 'stat', 
      title: '30+', 
      subtitle: 'Merken geholpen', 
      description: 'Van start-up tot multinational', 
      color: 'green' 
    },
    { 
      type: 'video', 
      src: 'https://gethyped.b-cdn.net/Petrol%20Head/petrolhead-loop.mp4', 
      thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/69c402fa5b2a05b98200d317_video-thumb-02.avif' 
    }
  ];

  return (
    <header ref={heroRef} className="py-10 overflow-hidden">
      <div className="px-4 sm:px-8 max-w-[1400px] mx-auto">
        <div className="text-start mb-12">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-2 sm:mb-4 text-[#161616]">
            Get Hyped. Get
          </h1>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 sm:mb-6 text-[#161616]">
            Noticed. Get Results.
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-bold">
            Klaar met gokken op content <br className="hidden sm:block"/>die niets oplevert?
          </p>
        </div>
        
        <div className="hero-cards-container flex justify-center relative flex-wrap md:flex-nowrap mt-8 md:mt-0">
          {cardsData.map((card, idx) => (
            <div 
              key={idx}
              ref={el => cardsRef.current[idx] = el}
              className="results-card relative cursor-pointer transition-all duration-500"
              style={{ 
                width: '300px',
                height: '430px',
                marginLeft: idx !== 0 ? '-.5vw' : '0',
                transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), z-index 0s',
                willChange: 'transform'
              }}
            >
              {card.type === 'stat' ? (
                <div className={`w-full h-full ${card.color === 'blue' ? 'bg-[#0D8DFF]' : 'bg-[#33C791]'} rounded-3xl p-6 text-white shadow-xl flex flex-col`}>
                  <div className="text-5xl text-black font-bold mb-4">{card.title}</div>
                  <div className="flex-1"></div>
                  <div className="w-full">
                    <h3 className="text-black text-lg font-semibold mb-2">{card.subtitle}</h3>
                    <div className="bg-black h-0.5 w-full my-3"></div>
                    <p className="text-black text-base mt-2">{card.description}</p>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl overflow-hidden relative shadow-xl w-full h-full">
                  <img 
                    src={card.thumb} 
                    alt="" 
                    className="w-full h-full object-cover" 
                  />
                  <video 
                    muted 
                    loop 
                    playsInline 
                    autoPlay 
                    src={card.src} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @media (min-width: 1024px) {
          .results-card:not(:first-child) { 
            margin-left: -6vw; 
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .results-card:not(:first-child) { 
            margin-left: -4vw; 
          }
          .results-card {
            width: 240px !important;
            height: 380px !important;
          }
        }
        @media (max-width: 767px) {
          .hero-cards-container {
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
          }
          .results-card {
            margin-left: 0 !important;
            width: 280px !important;
            height: 430px !important;
          }
          .results-card:not(:first-child) {
            margin-left: 0 !important;
          }
        }
        @media (max-width: 480px) {
          .results-card {
            width: 260px !important;
            height: 400px !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Hero;