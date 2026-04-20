// import React, { useRef } from 'react';
// import { useGSAP } from '../../hooks/useGSAP';

// const Clients = () => {
//   const clientsRef = useRef(null);
  
//   useGSAP(() => {
//     if (!window.gsap || !clientsRef.current) return;
    
//     const content = clientsRef.current.querySelector('.clients-marquee-container');
//     if (!content) return;
    
//     const originalCards = Array.from(content.children);
//     originalCards.forEach(card => {
//       const clone = card.cloneNode(true);
//       content.appendChild(clone);
//     });
    
//     const cards = clientsRef.current.querySelectorAll('.client-card');
//     const cardsLength = cards.length / 2;
//     const half = content.clientWidth / 2;
    
//     const wrap = window.gsap.utils.wrap(-half, 0);
//     let total = 0;
    
//     const xTo = window.gsap.quickTo(content, "x", {
//       duration: 0.5,
//       ease: 'power3',
//       modifiers: { x: window.gsap.utils.unitize(wrap) },
//     });
    
//     const itemValues = [];
//     for (let i = 0; i < cardsLength; i++) {
//       itemValues.push((Math.random() - 0.5) * 20);
//     }
    
//     const tl = window.gsap.timeline({ paused: true });
//     tl.to(cards, {
//       rotate: (index) => (itemValues[index % cardsLength]),
//       xPercent: (index) => (itemValues[index % cardsLength]),
//       yPercent: (index) => (itemValues[index % cardsLength]),
//       scale: 0.95,
//       duration: 0.5,
//       ease: 'back.inOut(3)',
//     });
    
//     let isDragging = false;
    
//     const handlePress = () => {
//       isDragging = true;
//       tl.play();
//     };
    
//     const handleDrag = (self) => {
//       if (!isDragging) return;
//       total += self.deltaX;
//       xTo(total);
//     };
    
//     const handleRelease = () => {
//       isDragging = false;
//       tl.reverse();
//     };
    
//     let observer = null;
//     if (window.Observer) {
//       observer = window.Observer.create({
//         target: content,
//         type: "pointer,touch",
//         onPress: handlePress,
//         onDrag: handleDrag,
//         onRelease: handleRelease,
//         onStop: handleRelease,
//       });
//     }
    
//     let animationId;
//     const tick = (time, deltaTime) => {
//       total -= deltaTime / 10;
//       xTo(total);
//       animationId = requestAnimationFrame(() => tick(time, deltaTime));
//     };
//     animationId = requestAnimationFrame(tick);
    
//     return () => {
//       if (animationId) cancelAnimationFrame(animationId);
//       if (observer && observer.kill) observer.kill();
//     };
//   }, [clientsRef.current]);

//   const clients = [
//     'Bullit Digital', 'Morssinkhof', 'Salontopper', 'Seesing Flex', 
//     'Graafschap College', 'Fides', 'SRHK', 'KNLTB', 'THO', 'De Talententuin', 'ZCLV'
//   ];

//   return (
//     <section ref={clientsRef} className="py-16">
//       <div className="px-8 max-w-[1400px] mx-auto">
//         <div className="mb-16 w-[500px]">
//           <h2 className="text-6xl  font-semibold">These brands got hyped.</h2>
//         </div>
        
//         <div className="overflow-hidden">
//           <div className="clients-marquee-container flex gap-4 cursor-grab select-none w-max">
//             {clients.map((client, idx) => (
//               <div key={idx} className="client-card h-64 w-64 border-2 border-black  rounded-2xl min-w-[180px] text-center">
//                 <span className="font-medium">{client}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Clients;






// import React, { useRef } from 'react';
// import { useGSAP } from '../../hooks/useGSAP';

// const Clients = () => {
//   const clientsRef = useRef(null);

//   useGSAP(() => {
//     // ১. প্রয়োজনীয় প্লাগইন চেক এবং রেজিস্টার
//     if (!window.gsap) return;
    
//     // Observer রেজিস্টার করা নিশ্চিত করুন (যদি আগে না করা থাকে)
//     if (window.Observer) {
//       window.gsap.registerPlugin(window.Observer);
//     }

//     const content = clientsRef.current.querySelector('.clients-marquee-container');
//     if (!content) return;

//     // ২. কার্ড ক্লোন করা (Infinite scroll এর জন্য)
//     const originalCards = Array.from(content.children);
//     originalCards.forEach((card) => {
//       const clone = card.cloneNode(true);
//       content.appendChild(clone);
//     });

//     // ৩. উইডথ ক্যালকুলেশন (অপেক্ষা করুন যাতে এলিমেন্ট রেন্ডার হয়)
//     const cards = clientsRef.current.querySelectorAll('.client-card');
//     const gap = 24; // gap-6 = 24px
//     const totalWidth = (originalCards.length * 256) + (originalCards.length * gap); 

//     // ৪. মেইন অটো-লুপ এনিমেশন
//     const loop = window.gsap.to(content, {
//       x: `-=${totalWidth}`,
//       duration: 25,
//       ease: 'none',
//       repeat: -1,
//       modifiers: {
//         x: window.gsap.utils.unitize(window.gsap.utils.wrap(0, -totalWidth))
//       }
//     });

//     // ৫. র‍্যান্ডম রোটেশন টাইমলাইন
//     const tl = window.gsap.timeline({ paused: true });
//     tl.to(cards, {
//       rotate: () => (Math.random() - 0.5) * 20,
//       scale: 0.95,
//       duration: 0.3,
//       ease: 'power2.out',
//     });

//     // ৬. ড্র্যাগ এবং অটো-মুভমেন্ট হ্যান্ডেলার
//     let observer = window.Observer.create({
//       target: content,
//       type: "pointer,touch",
//       onPress: () => {
//         tl.play();
//         loop.pause();
//       },
//       onRelease: () => {
//         tl.reverse();
//         loop.play();
//       },
//       onDrag: (self) => {
//         // ড্র্যাগ করার সময় x পজিশন আপডেট
//         const currentX = window.gsap.getProperty(content, "x");
//         const newX = currentX + self.deltaX;
//         window.gsap.set(content, { 
//           x: window.gsap.utils.wrap(0, -totalWidth, newX) 
//         });
//       }
//     });

//     return () => {
//       loop.kill();
//       tl.kill();
//       if (observer) observer.kill();
//     };
//   }, { scope: clientsRef });

//   const clients = [
//     'Bullit Digital', 'Morssinkhof', 'Salontopper', 'Seesing Flex', 
//     'Graafschap College', 'Fides', 'SRHK', 'KNLTB', 'THO', 'De Talententuin', 'ZCLV'
//   ];

//   return (
//     <section ref={clientsRef} className="py-24 overflow-hidden bg-white">
//       <div className="px-8 max-w-[1400px] mx-auto mb-16">
//         <h2 className="text-7xl font-bold tracking-tighter">These brands got hyped.</h2>
//       </div>

//       <div className="clients-marquee-container flex gap-4 cursor-grab active:cursor-grabbing w-max">
//         {clients.map((client, idx) => (
//           <div 
//             key={idx} 
//             className="client-card h-64 w-64 border-2 border-black rounded-[1rem] flex flex-col items-center justify-center bg-white p-6 transition-colors   group ]"
//           >
//             <span className="font-black text-2xl text-center leading-tight">
//               {client}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Clients;



import React, { useRef, useEffect } from 'react';

const Clients = () => {
  const clientsRef = useRef(null);

  useEffect(() => {
    // Wait for GSAP to be loaded
    const checkGSAP = setInterval(() => {
      if (window.gsap && window.Observer && clientsRef.current) {
        clearInterval(checkGSAP);
        initAnimation();
      }
    }, 100);

    // Timeout after 5 seconds
    const timeout = setTimeout(() => clearInterval(checkGSAP), 10000);
    
    const initAnimation = () => {
      if (!window.gsap || !clientsRef.current) return;
      
      if (window.Observer) {
        window.gsap.registerPlugin(window.Observer);
      }

      // Wait for DOM to be ready
      setTimeout(() => {
        const content = clientsRef.current.querySelector('.clients-marquee-container');
        if (!content) return;

        const originalCards = Array.from(content.children);
        if (originalCards.length === 0) return;
        
        // Calculate total width for seamless loop
        let totalWidth = 0;
        originalCards.forEach(card => {
          totalWidth += card.offsetWidth + 24; // 24px gap
        });

        if (totalWidth === 0) return;

        // Duplicate cards for infinite effect
        originalCards.forEach((card) => {
          const clone = card.cloneNode(true);
          content.appendChild(clone);
        });

        const allCards = clientsRef.current.querySelectorAll('.client-card');
        
        // Store random angles for each card
        const randomAngles = [];
        allCards.forEach(() => {
          randomAngles.push((Math.random() - 0.5) * 15);
        });

        // Auto-scroll animation from right to left
        const autoScroll = window.gsap.to(content, {
          x: `-=${totalWidth}`,
          duration: 50,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: window.gsap.utils.unitize(window.gsap.utils.wrap(0, -totalWidth))
          }
        });

        // Timeline for random angle changes when dragging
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

        // Drag functionality with GSAP Observer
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
    <section ref={clientsRef} className="py-24 overflow-hidden">
      <div className=" max-w-[450px] ml-8 mb-16">
        <h2 className="text-2xl sm:text-4xl lg:text-6xl text-[#161616] font-semibold tracking-tighter">
          These brands got hyped.
        </h2>
      </div>

      <div className="relative overflow-hidden p-8">
        <div 
          className="clients-marquee-container flex gap-6 cursor-grab w-max"
          style={{ userSelect: 'none' }}
        >
          {clients.map((client, idx) => (
            <div 
              key={idx} 
              className="client-card h-56 w-56 sm:h-64 sm:w-64 border-[1px] border-[#ABA7A1] rounded-2xl flex flex-col items-center justify-center  p-6 transition-shadow "
              style={{ willChange: 'transform' }}
            >
              <span className="font-black text-xl sm:text-2xl text-center leading-tight">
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