import React, { useRef, useEffect } from 'react';

const Clients = () => {
  const clientsRef = useRef(null);

  useEffect(() => {
    const checkGSAP = setInterval(() => {
      if (window.gsap && window.Observer && clientsRef.current) {
        clearInterval(checkGSAP);
        initAnimation();
      }
    }, 100);

    const timeout = setTimeout(() => clearInterval(checkGSAP), 10000);
    
    const initAnimation = () => {
      if (!window.gsap || !clientsRef.current) return;
      
      if (window.Observer) {
        window.gsap.registerPlugin(window.Observer);
      }

      setTimeout(() => {
        const content = clientsRef.current.querySelector('.clients-marquee-container');
        if (!content) return;

        const originalCards = Array.from(content.children);
        if (originalCards.length === 0) return;
        
        let totalWidth = 0;
        originalCards.forEach(card => {
          totalWidth += card.offsetWidth + 24; 
        });

        if (totalWidth === 0) return;

        originalCards.forEach((card) => {
          const clone = card.cloneNode(true);
          content.appendChild(clone);
        });

        const allCards = clientsRef.current.querySelectorAll('.client-card');
        
        const randomAngles = [];
        allCards.forEach(() => {
          randomAngles.push((Math.random() - 0.5) * 15);
        });

        const autoScroll = window.gsap.to(content, {
          x: `-=${totalWidth}`,
          duration: 50,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: window.gsap.utils.unitize(window.gsap.utils.wrap(0, -totalWidth))
          }
        });

        const angleTimeline = window.gsap.timeline({ paused: true });
        angleTimeline.to(allCards, {
          rotate: (index) => randomAngles[index % randomAngles.length],
          scale: 0.95,
          duration: 0.3,
          ease: 'back.out(1)',
          stagger: 0.01
        });

        let isDragging = false;
        let currentX = 0;

        let observer = null;
        if (window.Observer) {
          observer = window.Observer.create({
            target: content,
            type: "pointer,touch",
            onPress: (self) => {
              isDragging = true;
              currentX = window.gsap.getProperty(content, "x");
              autoScroll.pause();
              angleTimeline.play();
              content.style.cursor = 'grabbing';
            },
            onDrag: (self) => {
              if (!isDragging) return;
              const deltaX = self.deltaX;
              const newX = currentX + deltaX;
              const wrappedX = window.gsap.utils.wrap(0, -totalWidth, newX);
              window.gsap.set(content, { x: wrappedX });
              currentX = wrappedX;
            },
            onRelease: () => {
              isDragging = false;
              autoScroll.play();
              angleTimeline.reverse();
              content.style.cursor = 'grab';
            },
            onStop: () => {
              if (isDragging) {
                isDragging = false;
                autoScroll.play();
                angleTimeline.reverse();
                content.style.cursor = 'grab';
              }
            }
          });
        }
      }, 100);
    };

    return () => clearTimeout(timeout);
  }, []);

  const clients = [
    'Bullit Digital', 'Morssinkhof', 'Salontopper', 'Seesing Flex', 
    'Graafschap College', 'Fides', 'SRHK', 'KNLTB', 'THO', 'De Talententuin', 'ZCLV'
  ];

  return (
    <section ref={clientsRef} className="py-12 md:py-24 overflow-hidden">
      <div className="max-w-[450px] ml-4 md:ml-8 mb-8 md:mb-16">
        <h2 className="text-2xl sm:text-4xl lg:text-6xl text-[#161616] font-semibold tracking-tighter">
          These brands got hyped.
        </h2>
      </div>

      <div className="relative overflow-hidden p-4 md:p-8">
        <div 
          className="clients-marquee-container flex gap-4 md:gap-6 cursor-grab w-max"
          style={{ userSelect: 'none' }}
        >
          {clients.map((client, idx) => (
            <div 
              key={idx} 
              className="client-card h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64 border-[1px] border-[#ABA7A1] rounded-xl md:rounded-2xl flex flex-col items-center justify-center p-4 md:p-6 transition-shadow"
              style={{ willChange: 'transform' }}
            >
              <span className="font-black text-base sm:text-xl md:text-2xl text-center leading-tight">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;