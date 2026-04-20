// import React, { useRef } from 'react';
// import { useGSAP } from '../../hooks/useGSAP';
// import Button from '../ui/Button';

// const Expertises = () => {
//   const expertiseRef = useRef(null);
  
//   useGSAP(() => {
//     if (!window.gsap || !window.ScrollTrigger || !expertiseRef.current) return;
    
//     window.ScrollTrigger.refresh();
//     const slides = expertiseRef.current.querySelectorAll('.expertise-slide');
    
//     slides.forEach((slide, index) => {
//       const isLast = index === slides.length - 1;
//       const contentWrapper = slide.querySelector('.expertise-wrap');
//       const content = slide.querySelector('.expertise-content');
      
//       if (!isLast && contentWrapper && content) {
//         window.gsap.to(content, {
//           rotationZ: (Math.random() - 0.5) * 10,
//           scale: 0.7,
//           rotationX: 40,
//           ease: 'power1.in',
//           scrollTrigger: {
//             trigger: slide,
//             start: 'top top',
//             end: '+=' + window.innerHeight,
//             scrub: true,
//             invalidateOnRefresh: true,
//           }
//         });
        
//         const pinDuration = window.innerHeight;
//         window.gsap.to(content, {
//           autoAlpha: 0,
//           ease: 'power1.inOut',
//           scrollTrigger: {
//             trigger: slide,
//             start: `top+=${pinDuration * 0.75} top`,
//             end: `top+=${pinDuration} top`,
//             scrub: true,
//             invalidateOnRefresh: true,
//           }
//         });
//       }
//     });
    
//     return () => {
//       if (window.ScrollTrigger) {
//         window.ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//       }
//     };
//   }, [expertiseRef.current]);

//   const expertises = [
//     {
//       title: 'Social strategy',
//       number: '01',
//       color: 'white',
//       video: 'https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4',
//       subtitle: 'Slimme strategie. Sterke start.',
//       description: 'We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.',
//       link: '/expertises/social-strategie'
//     },
//     {
//       title: 'Content creation',
//       number: '02',
//       color: 'pink',
//       video: 'https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4',
//       subtitle: 'Content die opvalt en raakt.',
//       description: 'We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.',
//       link: '/expertises/content-creatie'
//     },
//     {
//       title: 'Activation',
//       number: '03',
//       color: 'green',
//       video: 'https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4',
//       subtitle: 'Zichtbaar waar en wanneer het telt.',
//       description: 'De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.',
//       link: '/expertises/activatie'
//     },
//     {
//       title: 'Data',
//       number: '04',
//       color: 'blue',
//       video: 'https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4',
//       subtitle: 'Inzichten die impact maken.',
//       description: 'We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.',
//       link: '/expertises/data'
//     }
//   ];

//   const colorClasses = {
//     white: 'bg-white',
//     pink: 'bg-[#FCB8FA]',
//     green: 'bg-[#33C791]',
//     blue: 'bg-[#0D8DFF]'
//   };

//   return (
//     <section ref={expertiseRef} className="px-8 pb-24">
//       <div className="max-w-[1400px] mx-auto">
//         <div className="flex flex-col gap-12">
//           {expertises.map((exp, idx) => (
//             <div key={idx} className="expertise-slide relative">
//               <div className="expertise-wrap relative">
//                 <div className={`${colorClasses[exp.color]} rounded-3xl p-8 shadow-lg flex`}>


//                     <div className="flex flex-col justify-between items-start mb-6">

//                       <div className={`text-sm text-black uppercase tracking-wide font-semibold rounded-lg ${idx===0 ? "bg-[#EAE4D8]" : "bg-white"}  p-2`}>Expertise</div>
//                       <h2 className="text-7xl mt-2 font-semibold">{exp.title}</h2>
//                       <div className='flex-1 h-[80px]'></div>
//                       <div className='w-80'>
//                         <h3 className="text-xl font-semibold mb-3">{exp.subtitle}</h3>
//                         <p className="mb-6 font-semibold">{exp.description}</p>
//                         <div className="hidden lg:block z-10 mt-4">
//                           <button
//                             className="group relative flex flex-row bg-[#FA5424] pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
//                           >
//                             <span className="font-semibold text-white text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
//                             Meer over {exp.title.toLowerCase()}
//                             </span>
//                             <div className="pr-1.5 pl-1.5 items-center flex rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
//                               <p className='text-black font-bold'>→</p>
//                             </div>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
                    
//                   <div className='flex-1'></div>
//                   <div className='flex items-right'>
//                     <div className="flex gap-1 font-bold text-[#EAE4D8] text-7xl">
//                       <div>{exp.number}</div>
//                     </div>
//                     <div className="mb-6 mt-24 w-[250px] h-[350px] border-8 border-[#FA5424] rounded-3xl rotate-[3deg] z-1">
//                       <video 
//                         muted 
//                         loop 
//                         playsInline 
//                         autoPlay 
//                         src={exp.video} 
//                         className="h-full w-full object-cover rounded-2xl z-0"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Expertises;


// import React, { useRef, useEffect } from 'react';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';

// const Expertises = () => {
//   const expertiseRef = useRef(null);
//   const cardsRef = useRef([]);
  
//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);
    
//     if (!expertiseRef.current) return;
    
//     const cards = cardsRef.current;
//     const cardsLength = cards.length;
    
//     // Kill any existing ScrollTriggers
//     ScrollTrigger.getAll().forEach(trigger => {
//       if (trigger.vars && trigger.vars.trigger && trigger.vars.trigger.classList && 
//           trigger.vars.trigger.classList.contains('expertise-slide')) {
//         trigger.kill();
//       }
//     });
    
//     // Setup scroll animations for each card
//     cards.forEach((card, idx) => {
//       if (!card) return;
      
//       const isLast = idx === cardsLength - 1;
      
//       if (!isLast) {
//         // Create timeline for each card
//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: card,
//             start: 'top top',
//             end: 'bottom top',
//             scrub: 1.5,
//             pin: true,
//             pinSpacing: true,
//             invalidateOnRefresh: true,
//             anticipatePin: 1
//           }
//         });
        
//         // Animate the card - tilt backward
//         tl.to(card, {
//           rotationX: 25,
//           rotationZ: (Math.random() - 0.5) * 8,
//           scale: 0.85,
//           y: -50,
//           duration: 1,
//           ease: 'power2.inOut',
//           transformOrigin: 'bottom center'
//         });
        
//         // Fade out slightly
//         tl.to(card, {
//           opacity: 0.3,
//           duration: 0.5,
//           ease: 'power2.inOut'
//         }, 0);
//       }
//     });
    
//     // Setup appearing animations for cards coming from bottom
//     cards.forEach((card, idx) => {
//       if (!card) return;
      
//       if (idx > 0) {
//         const prevCard = cards[idx - 1];
        
//         ScrollTrigger.create({
//           trigger: prevCard,
//           start: 'top bottom',
//           end: 'bottom top',
//           onUpdate: (self) => {
//             const progress = self.progress;
//             // Card comes from bottom as previous card tilts
//             if (progress > 0.3) {
//               const appearProgress = (progress - 0.3) / 0.7;
//               gsap.set(card, {
//                 opacity: appearProgress,
//                 y: 100 - (appearProgress * 100),
//                 scale: 0.9 + (appearProgress * 0.1)
//               });
//             }
//           }
//         });
//       }
//     });
    
//     // Reverse animation when scrolling up
//     cards.forEach((card, idx) => {
//       if (!card) return;
      
//       ScrollTrigger.create({
//         trigger: card,
//         start: 'top bottom',
//         end: 'top top',
//         onUpdate: (self) => {
//           const progress = 1 - self.progress;
//           if (idx < cardsLength - 1) {
//             const nextCard = cards[idx + 1];
//             if (nextCard && progress < 0.7) {
//               const resetProgress = 1 - (progress / 0.7);
//               gsap.set(nextCard, {
//                 opacity: resetProgress,
//                 y: 100 - (resetProgress * 100),
//                 scale: 0.9 + (resetProgress * 0.1)
//               });
//             }
//           }
//         }
//       });
//     });
    
//     return () => {
//       ScrollTrigger.getAll().forEach(trigger => {
//         if (trigger.vars && trigger.vars.trigger && trigger.vars.trigger.classList && 
//             trigger.vars.trigger.classList.contains('expertise-slide')) {
//           trigger.kill();
//         }
//       });
//     };
//   }, []);

//   const expertises = [
//     {
//       title: 'Social strategy',
//       number: '01',
//       color: 'white',
//       video: 'https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4',
//       subtitle: 'Slimme strategie. Sterke start.',
//       description: 'We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.',
//       link: '/expertises/social-strategie'
//     },
//     {
//       title: 'Content creation',
//       number: '02',
//       color: 'pink',
//       video: 'https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4',
//       subtitle: 'Content die opvalt en raakt.',
//       description: 'We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.',
//       link: '/expertises/content-creatie'
//     },
//     {
//       title: 'Activation',
//       number: '03',
//       color: 'green',
//       video: 'https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4',
//       subtitle: 'Zichtbaar waar en wanneer het telt.',
//       description: 'De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.',
//       link: '/expertises/activatie'
//     },
//     {
//       title: 'Data',
//       number: '04',
//       color: 'blue',
//       video: 'https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4',
//       subtitle: 'Inzichten die impact maken.',
//       description: 'We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.',
//       link: '/expertises/data'
//     }
//   ];

//   const colorClasses = {
//     white: 'bg-white',
//     pink: 'bg-[#FCB8FA]',
//     green: 'bg-[#33C791]',
//     blue: 'bg-[#0D8DFF]'
//   };

//   return (
//     <section ref={expertiseRef} className="relative min-h-screen overflow-hidden">
//       <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
//         <div className="relative">
//         {expertises.map((exp, idx) => (
//           <div 
//             key={idx}
//             ref={el => cardsRef.current[idx] = el}
//             className="expertise-slide relative w-full min-h-screen flex items-center justify-center"
//             style={{
//               position: 'relative',
//               zIndex: expertises.length - idx,
//               transformStyle: 'preserve-3d',
//               perspective: '1000px'
//             }}
//           >
//             <div className="expertise-wrap relative w-full max-w-[1400px] mx-auto px-4 sm:px-8">
//               <div className={`${colorClasses[exp.color]} rounded-3xl shadow-xl transform-gpu transition-all duration-300 expertise-content-inner`}
//                 style={{
//                   transformStyle: 'preserve-3d',
//                   transition: 'border-radius 0.3s ease'
//                 }}
//               >
//                 <div className="p-6 lg:p-8">
//                   <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
//                     {/* Left side - Content */}
//                     <div className="flex-1">
//                       <div className={`text-sm text-black uppercase tracking-wide font-semibold rounded-lg ${
//                         idx === 0 ? "bg-[#EAE4D8]" : "bg-white/80"
//                       } p-2 inline-block w-fit`}>
//                         Expertise
//                       </div>
//                       <h2 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl mt-4 font-semibold">
//                         {exp.title}
//                       </h2>
//                       <div className="h-8 lg:h-16"></div>
//                       <div className="max-w-md lg:max-w-sm">
//                         <h3 className="text-lg lg:text-xl font-semibold mb-2 lg:mb-3">{exp.subtitle}</h3>
//                         <p className="text-sm lg:text-base mb-4 lg:mb-6 font-semibold text-gray-700">
//                           {exp.description}
//                         </p>
//                         <button
//                           className="group relative flex flex-row bg-[#FA5424] pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
//                         >
//                           <span className="font-semibold text-white text-xs lg:text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
//                             Meer over {exp.title.toLowerCase()}
//                           </span>
//                           <div className="pr-1.5 pl-1.5 items-center flex rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
//                             <p className='text-black font-bold text-sm lg:text-base'>→</p>
//                           </div>
//                         </button>
//                       </div>
//                     </div>
                    
//                     {/* Right side - Video */}
//                     <div className="flex-1 flex justify-center lg:justify-end items-center mt-6 lg:mt-0">
//                       <div className="relative">
//                         <div className="w-[220px] h-[300px] sm:w-[250px] sm:h-[350px] lg:w-[280px] lg:h-[380px] border-4 lg:border-8 border-[#FA5424] rounded-2xl lg:rounded-3xl rotate-[3deg] overflow-hidden shadow-2xl">
//                           <video 
//                             muted 
//                             loop 
//                             playsInline 
//                             autoPlay 
//                             src={exp.video} 
//                             className="h-full w-full object-cover"
//                           />
//                         </div>
//                         <div className="absolute -top-4 -right-4 flex gap-1 font-bold text-[#EAE4D8] text-5xl lg:text-7xl opacity-30">
//                           <div>{exp.number}</div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//         </div>
//       </div>
      
//       <style jsx>{`
//         .expertise-slide {
//           transform-style: preserve-3d;
//           backface-visibility: hidden;
//         }
        
//         @media (max-width: 768px) {
//           .expertise-slide {
//             min-height: 80vh;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Expertises;




// import React, { useRef, useEffect } from 'react';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';

// const Expertises = () => {
//   const expertiseRef = useRef(null);
//   const cardsRef = useRef([]);
  
//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);
    
//     if (!expertiseRef.current) return;
    
//     const cards = cardsRef.current;
//     const cardsLength = cards.length;
    
//     // Set initial positions - all cards except first start below
//     cards.forEach((card, idx) => {
//       if (!card) return;
//       if (idx > 0) {
//         gsap.set(card, {
//           y: 150,
//           scale: 0.85,
//           opacity: 0,
//           rotationX: 0,
//           rotationZ: 0
//         });
//       }
//     });
    
//     // Setup animations for each card
//     cards.forEach((card, idx) => {
//       if (!card) return;
      
//       const isLast = idx === cardsLength - 1;
      
//       if (!isLast) {
//         // Create scroll-triggered animation
//         ScrollTrigger.create({
//           trigger: card,
//           start: 'top top',
//           end: 'bottom top',
//           scrub: 1.2,
//           pin: true,
//           pinSpacing: true,
//           anticipatePin: 1,
//           onUpdate: (self) => {
//             const progress = self.progress;
            
//             // Animate current card - tilt backward
//             const rotateX = progress * 25;
//             const rotateZ = (Math.random() - 0.5) * 6 * progress;
//             const scale = 1 - (progress * 0.15);
//             const yOffset = -progress * 60;
//             const opacity = 1 - (progress * 0.5);
            
//             gsap.set(card, {
//               rotationX: rotateX,
//               rotationZ: rotateZ,
//               scale: scale,
//               y: yOffset,
//               opacity: opacity,
//               transformOrigin: 'bottom center',
//               ease: 'power1.out'
//             });
            
//             // IMMEDIATELY bring next card up - NO DELAY
//             // As soon as progress > 0, next card starts rising
//             if (idx + 1 < cardsLength && cards[idx + 1]) {
//               // Next card rises immediately with same progress
//               const nextCardProgress = progress; // No delay, same progress
//               const nextCardY = 200 - (nextCardProgress * 250);
//               const nextCardScale = 0.7 + (nextCardProgress * 0.35);
//               const nextCardOpacity = nextCardProgress * 1.2;
//               const nextCardRotateX = (1 - nextCardProgress) * -10;
//               const nextCardRotateZ = (Math.random() - 0.5) * 4 * (1 - nextCardProgress);
              
//               gsap.set(cards[idx + 1], {
//                 y: nextCardY,
//                 scale: nextCardScale,
//                 opacity: Math.min(1, nextCardOpacity),
//                 rotationX: nextCardRotateX,
//                 rotationZ: nextCardRotateZ,
//                 ease: 'power1.out'
//               });
//             }
//           }
//         });
//       } else {
//         // Last card - fade in from bottom
//         ScrollTrigger.create({
//           trigger: card,
//           start: 'top bottom',
//           end: 'top top',
//           scrub: 1,
//           onUpdate: (self) => {
//             const progress = self.progress;
//             gsap.set(card, {
//               opacity: progress,
//               y: 200 - (progress * 200),
//               scale: 0.7 + (progress * 0.3)
//             });
//           }
//         });
//       }
//     });
    
//     // Handle reverse scroll (scrolling up) - immediate response
//     cards.forEach((card, idx) => {
//       if (!card) return;
      
//       ScrollTrigger.create({
//         trigger: card,
//         start: 'top bottom',
//         end: 'top top',
//         onUpdate: (self) => {
//           if (idx > 0 && self.progress < 0.5) {
//             const resetProgress = 1 - (self.progress / 0.5);
//             const prevCard = cards[idx - 1];
            
//             if (prevCard) {
//               const prevCardRotateX = resetProgress * 25;
//               const prevCardScale = 1 - (resetProgress * 0.15);
//               const prevCardY = -resetProgress * 60;
              
//               gsap.set(prevCard, {
//                 rotationX: prevCardRotateX,
//                 scale: prevCardScale,
//                 y: prevCardY,
//                 opacity: 1 - (resetProgress * 0.5)
//               });
              
//               // Immediately reset current card position when scrolling up
//               const currentResetProgress = 1 - (self.progress / 0.5);
//               gsap.set(card, {
//                 y: 200 - (currentResetProgress * 250),
//                 scale: 0.7 + (currentResetProgress * 0.35),
//                 opacity: currentResetProgress * 1.2
//               });
//             }
//           }
//         }
//       });
//     });
    
//     return () => {
//       ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//     };
//   }, []);

//   const expertises = [
//     {
//       title: 'Social strategy',
//       number: '01',
//       color: 'white',
//       video: 'https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4',
//       subtitle: 'Slimme strategie. Sterke start.',
//       description: 'We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.',
//       link: '/expertises/social-strategie'
//     },
//     {
//       title: 'Content creation',
//       number: '02',
//       color: 'pink',
//       video: 'https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4',
//       subtitle: 'Content die opvalt en raakt.',
//       description: 'We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.',
//       link: '/expertises/content-creatie'
//     },
//     {
//       title: 'Activation',
//       number: '03',
//       color: 'green',
//       video: 'https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4',
//       subtitle: 'Zichtbaar waar en wanneer het telt.',
//       description: 'De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.',
//       link: '/expertises/activatie'
//     },
//     {
//       title: 'Data',
//       number: '04',
//       color: 'blue',
//       video: 'https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4',
//       subtitle: 'Inzichten die impact maken.',
//       description: 'We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.',
//       link: '/expertises/data'
//     }
//   ];

//   const colorClasses = {
//     white: 'bg-white',
//     pink: 'bg-[#FCB8FA]',
//     green: 'bg-[#33C791]',
//     blue: 'bg-[#0D8DFF]'
//   };

//   return (
//     <section ref={expertiseRef} className="relative min-h-screen overflow-hidden bg-[#FAF4EC]">
//       <div className="relative">
//         {expertises.map((exp, idx) => (
//           <div 
//             key={idx}
//             ref={el => cardsRef.current[idx] = el}
//             className="expertise-slide relative w-full min-h-screen flex items-center justify-center"
//             style={{
//               position: 'relative',
//               zIndex: expertises.length - idx,
//               transformStyle: 'preserve-3d',
//               perspective: '1000px'
//             }}
//           >
//             <div className="expertise-wrap relative w-full max-w-[1400px] mx-auto px-4 sm:px-8">
//               <div className={`${colorClasses[exp.color]} rounded-3xl shadow-xl transform-gpu transition-all duration-300 expertise-content-inner`}
//                 style={{
//                   transformStyle: 'preserve-3d',
//                   transition: 'border-radius 0.3s ease'
//                 }}
//               >
//                 <div className="p-6 lg:p-8">
//                   <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
//                     {/* Left side - Content */}
//                     <div className="flex-1">
//                       <div className={`text-sm text-black uppercase tracking-wide font-semibold rounded-lg ${
//                         idx === 0 ? "bg-[#EAE4D8]" : "bg-white/80"
//                       } p-2 inline-block w-fit`}>
//                         Expertise
//                       </div>
//                       <h2 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl mt-4 font-semibold">
//                         {exp.title}
//                       </h2>
//                       <div className="h-8 lg:h-16"></div>
//                       <div className="max-w-md lg:max-w-sm">
//                         <h3 className="text-lg lg:text-xl font-semibold mb-2 lg:mb-3">{exp.subtitle}</h3>
//                         <p className="text-sm lg:text-base mb-4 lg:mb-6 font-semibold text-gray-700">
//                           {exp.description}
//                         </p>
//                         <button
//                           className="group relative flex flex-row bg-[#FA5424] pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
//                         >
//                           <span className="font-semibold text-white text-xs lg:text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
//                             Meer over {exp.title.toLowerCase()}
//                           </span>
//                           <div className="pr-1.5 pl-1.5 items-center flex rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
//                             <p className='text-black font-bold text-sm lg:text-base'>→</p>
//                           </div>
//                         </button>
//                       </div>
//                     </div>
                    
//                     {/* Right side - Video */}
//                     <div className="flex-1 flex justify-center lg:justify-end items-center mt-6 lg:mt-0">
//                       <div className="relative">
//                         <div className="w-[220px] h-[300px] sm:w-[250px] sm:h-[350px] lg:w-[280px] lg:h-[380px] border-4 lg:border-8 border-[#FA5424] rounded-2xl lg:rounded-3xl rotate-[3deg] overflow-hidden shadow-2xl">
//                           <video 
//                             muted 
//                             loop 
//                             playsInline 
//                             autoPlay 
//                             src={exp.video} 
//                             className="h-full w-full object-cover"
//                           />
//                         </div>
//                         <div className="absolute -top-4 -right-4 flex gap-1 font-bold text-[#EAE4D8] text-5xl lg:text-7xl opacity-30">
//                           <div>{exp.number}</div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
      
//       <style jsx>{`
//         .expertise-slide {
//           transform-style: preserve-3d;
//           backface-visibility: hidden;
//           perspective: 1000px;
//         }
        
//         .expertise-content-inner {
//           transition: border-radius 0.3s ease, transform 0.3s ease;
//           transform-style: preserve-3d;
//         }
        
//         @media (max-width: 768px) {
//           .expertise-slide {
//             min-height: 80vh;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Expertises;




import React, { useRef } from 'react';
import { useGSAP } from '../../hooks/useGSAP';

const Expertises = () => {
  const containerRef = useRef(null);
  
  useGSAP(() => {
    if (!window.gsap || !window.ScrollTrigger) return;

    const slides = window.gsap.utils.toArray('.expertise-slide');
    
    slides.forEach((slide, index) => {
      // শেষ কার্ডটি বাদে সবগুলোকে আমরা অ্যানিমেশন দেব
      if (index < slides.length - 1) {
        const content = slide.querySelector('.expertise-wrap');
        
        window.gsap.to(content, {
          // রোটেশন এবং স্কেলিং ইফেক্ট
          rotationX: -20, // উপরের অংশ পেছনে হেলে যাওয়ার জন্য
          scale: 0.9,
          opacity: 0.5,
          transformOrigin: "bottom center", // গোড়া ঠিক রাখার জন্য
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            start: 'top top', // যখন কার্ডের মাথা স্ক্রিনের টপে পৌঁছাবে
            end: 'bottom top', // যখন কার্ডের তলা স্ক্রিনের টপে পৌঁছাবে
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
    <section ref={containerRef} className="px-8 pb-24 relative">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col">
          {expertises.map((exp, idx) => (
            <div 
              key={idx} 
              className="expertise-slide sticky top-0 h-screen flex items-center justify-center"
              style={{ perspective: '1000px' }} // 3D ইফেক্টের জন্য পারসপেক্টিভ
            >
              <div className={`expertise-wrap w-full h-[80vh] ${colorClasses[exp.color]} rounded-3xl p-8 shadow-2xl flex relative overflow-hidden`}>
                
                <div className="flex flex-col justify-between items-start mb-6 w-1/2">
                  <div className={`text-sm text-black uppercase tracking-wide font-semibold rounded-lg ${idx === 0 ? "bg-[#EAE4D8]" : "bg-white/50"} p-2`}>
                    Expertise
                  </div>
                  <h2 className="text-7xl mt-2 font-semibold">{exp.title}</h2>
                  <div className='w-80'>
                    <h3 className="text-xl font-semibold mb-3">{exp.subtitle}</h3>
                    <p className="mb-6 font-medium">{exp.description}</p>
                      <button
                        className="group relative flex flex-row bg-white pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
                      >
                        <span className="font-semibold text-black text-xs lg:text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
                          Meer over {exp.title.toLowerCase()}
                        </span>
                        <div className="pr-1.5 pl-1.5 items-center flex rounded-lg bg-black transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
                          <p className='text-white font-bold text-sm lg:text-base'>→</p>
                        </div>
                      </button>
                  </div>
                </div>

                <div className='flex flex-1 justify-end items-center gap-8'>
                  <div className="font-bold text-black/10 text-[8rem] absolute right-10 -top-6 select-none">
                    {exp.number}
                  </div>
                  <div className="w-[240px] h-[350px] mt-12 border-8 border-[#FA5424] rounded-3xl rotate-[3deg] z-10 overflow-hidden shadow-xl">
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