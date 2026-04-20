
import React, { useEffect, useState } from 'react';
//   }, [isModalOpen]);

//   // Prevent body scroll when modal is open
//   useEffect(() => {
//     if (isModalOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = '';
//     }
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [isModalOpen]);

//   // Prevent body scroll when mobile menu is open
//   useEffect(() => {
//     if (isMenuOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = '';
//     }
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [isMenuOpen]);

//   // Initialize all animations and effects
//   useEffect(() => {
//     // Update current year
//     updateCurrentYear();
    
//     // Load external scripts
//     const loadScripts = async () => {
//       // Load GSAP
//       if (!window.gsap) {
//         const gsapScript = document.createElement('script');
//         gsapScript.src = 'https://cdn.prod.website-files.com/gsap/3.14.2/gsap.min.js';
//         document.head.appendChild(gsapScript);
        
//         const scrollTriggerScript = document.createElement('script');
//         scrollTriggerScript.src = 'https://cdn.prod.website-files.com/gsap/3.14.2/ScrollTrigger.min.js';
//         document.head.appendChild(scrollTriggerScript);
        
//         await Promise.all([
//           new Promise(resolve => { gsapScript.onload = resolve; }),
//           new Promise(resolve => { scrollTriggerScript.onload = resolve; }),
//         ]);
//       }
      
//       // Load Lenis
//       if (!window.Lenis) {
//         const lenisScript = document.createElement('script');
//         lenisScript.src = 'https://unpkg.com/lenis@1.1.5/dist/lenis.min.js';
//         document.head.appendChild(lenisScript);
//         await new Promise(resolve => { lenisScript.onload = resolve; });
//       }
      
//       // Initialize Lenis smooth scroll
//       if (window.Lenis && window.gsap) {
//         const lenis = new window.Lenis({
//           lerp: 0.1,
//           wheelMultiplier: 0.7,
//           infinite: false,
//           gestureOrientation: "vertical",
//           normalizeWheel: false,
//           smoothTouch: false
//         });
        
//         function raf(time) {
//           lenis.raf(time);
//           requestAnimationFrame(raf);
//         }
//         requestAnimationFrame(raf);
        
//         if (window.ScrollTrigger) {
//           lenis.on("scroll", window.ScrollTrigger.update);
//           window.gsap.ticker.add((time) => {
//             lenis.raf(time * 1000);
//           });
//           window.gsap.ticker.lagSmoothing(0);
//         }
//       }
//     };
    
//     loadScripts();
    
//     // Hide preloader after page load
//     const timer = setTimeout(() => {
//       if (preloaderRef.current) {
//         preloaderRef.current.style.opacity = '0';
//         setTimeout(() => {
//           if (preloaderRef.current) preloaderRef.current.style.display = 'none';
//         }, 500);
//       }
//     }, 1000);
    
//     return () => clearTimeout(timer);
//   }, []);

//   // GSAP Animation: Hero Cards Effect (mwg_effect025)
//   useGSAP(() => {
//     if (!window.gsap || !heroRef.current) return;
    
//     const container = heroRef.current.querySelector('.mwg_effect025 .container');
//     if (!container) return;
    
//     const containerW = container.clientWidth;
//     const cards = heroRef.current.querySelectorAll('.results-card');
//     const cardsLength = cards.length;
//     const cardContent = heroRef.current.querySelectorAll('.results-card');
    
//     let currentPortion = 0;
    
//     cards.forEach(card => {
//       window.gsap.set(card, {
//         xPercent: (Math.random() - 0.5) * 10,
//         yPercent: (Math.random() - 0.5) * 10,
//         rotation: (Math.random() - 0.5) * 20,
//       });
//     });
    
//     const resetPortion = (index) => {
//       if (cards[index]) {
//         window.gsap.to(cards[index], {
//           xPercent: (Math.random() - 0.5) * 10,
//           yPercent: (Math.random() - 0.5) * 10,
//           rotation: (Math.random() - 0.5) * 20,
//           scale: 1,
//           duration: 0.8,
//           ease: 'elastic.out(1, 0.75)',
//         });
//       }
//     };
    
//     const newPortion = (i) => {
//       window.gsap.to(cards[i], {
//         xPercent: 0,
//         yPercent: 0,
//         rotation: 0,
//         duration: 0.8,
//         scale: 1.1,
//         ease: 'elastic.out(1, 0.75)'
//       });
      
//       cardContent.forEach((cardContentEl, index) => {
//         if (index !== i) {
//           window.gsap.to(cardContentEl, {
//             xPercent: 24 / (index - i),
//             ease: 'elastic.out(1, 0.75)',
//             duration: 0.8
//           });
//         } else {
//           window.gsap.to(cardContentEl, {
//             xPercent: 0,
//             ease: 'elastic.out(1, 0.75)',
//             duration: 0.8
//           });
//         }
//       });
//     };
    
//     const handleMouseMove = (e) => {
//       const mouseX = e.clientX - container.getBoundingClientRect().left;
//       const percentage = mouseX / containerW;
//       const activePortion = Math.ceil(percentage * cardsLength);
      
//       if (currentPortion !== activePortion && activePortion > 0 && activePortion <= cardsLength) {
//         if (currentPortion !== 0) {
//           resetPortion(currentPortion - 1);
//         }
//         currentPortion = activePortion;
//         newPortion(currentPortion - 1);
//       }
//     };
    
//     const handleMouseLeave = () => {
//       resetPortion(currentPortion - 1);
//       currentPortion = 0;
      
//       window.gsap.to(cardContent, {
//         xPercent: 0,
//         ease: 'elastic.out(1, 0.75)',
//         duration: 0.8
//       });
//     };
    
//     container.addEventListener("mousemove", handleMouseMove);
//     container.addEventListener("mouseleave", handleMouseLeave);
    
//     return () => {
//       container.removeEventListener("mousemove", handleMouseMove);
//       container.removeEventListener("mouseleave", handleMouseLeave);
//     };
//   }, [heroRef.current]);

//   // GSAP Animation: Expertise Scroll Effect (mwg_effect031)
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

//   // GSAP Animation: Selected Work Scroll Effect
//   useGSAP(() => {
//     if (!window.gsap || !window.ScrollTrigger || !selectedWorkRef.current) return;
//     if (window.innerWidth > 478) {
//       const items = selectedWorkRef.current.querySelectorAll(".sw-collection .sw-item");
//       items.forEach((item, index) => {
//         let targetY;
//         if (index === 0) targetY = "0em";
//         if (index === 1) targetY = "-12em";
//         if (index === 2) targetY = "-24em";
        
//         if (targetY !== undefined) {
//           window.gsap.fromTo(item, {
//             y: "6em"
//           }, {
//             y: targetY,
//             ease: "none",
//             scrollTrigger: {
//               trigger: selectedWorkRef.current,
//               start: "top bottom",
//               end: "bottom top",
//               scrub: true,
//               invalidateOnRefresh: true,
//             }
//           });
//         }
//       });
//     }
    
//     return () => {
//       if (window.ScrollTrigger) {
//         window.ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//       }
//     };
//   }, [selectedWorkRef.current]);

//   // GSAP Animation: Clients Marquee Effect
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
//       modifiers: {
//         x: window.gsap.utils.unitize(wrap),
//       },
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
//       if (window.ScrollTrigger) window.ScrollTrigger.refresh();
//     };
//   }, [clientsRef.current]);

//   // Mouse Trail Effect (mwg_effect020)
//   useEffect(() => {
//     const root = document.querySelector('.mwg_effect020');
//     if (!root) return;
    
//     const images = [];
//     root.querySelectorAll('.medias img').forEach(image => {
//       images.push(image.getAttribute('src'));
//     });
    
//     let incr = 0;
//     let oldIncrX = 0;
//     let oldIncrY = 0;
//     const resetDist = window.innerWidth / 3;
//     let indexImg = 0;
    
//     const createMedia = (x, y, deltaX, deltaY) => {
//       const image = document.createElement("img");
//       image.setAttribute('src', images[indexImg]);
//       image.className = 'trail-image';
//       image.style.position = 'absolute';
//       image.style.pointerEvents = 'none';
//       image.style.zIndex = '9999';
//       image.style.width = '15vw';
//       image.style.objectFit = 'cover';
//       root.appendChild(image);
      
//       const tl = window.gsap.timeline({
//         onComplete: () => {
//           if (image && image.remove) image.remove();
//           if (tl && tl.kill) tl.kill();
//         }
//       });
      
//       tl.fromTo(image, {
//         xPercent: -50 + (Math.random() - 0.5) * 80,
//         yPercent: -50 + (Math.random() - 0.5) * 10,
//         scaleX: 1.3,
//         scaleY: 1.3
//       }, {
//         scaleX: 1,
//         scaleY: 1,
//         ease: 'elastic.out(2, 0.6)',
//         duration: 0.6
//       });
      
//       tl.fromTo(image, {
//         x,
//         y,
//         rotation: (Math.random() - 0.5) * 20,
//       }, {
//         x: '+=' + deltaX * 4,
//         y: '+=' + deltaY * 4,
//         rotation: (Math.random() - 0.5) * 20,
//         ease: 'power4.out',
//         duration: 1.5
//       }, '<');
      
//       tl.to(image, {
//         duration: 0.3,
//         scale: 0.5,
//         delay: 0.1,
//         ease: 'back.in(1.5)'
//       });
      
//       indexImg = (indexImg + 1) % images.length;
//     };
    
//     const handleMouseMove = (e) => {
//       if (oldIncrX === 0 && oldIncrY === 0) {
//         oldIncrX = e.clientX;
//         oldIncrY = e.clientY;
//         return;
//       }
      
//       const valX = e.clientX;
//       const valY = e.clientY;
      
//       incr += Math.abs(valX - oldIncrX) + Math.abs(valY - oldIncrY);
      
//       if (incr > resetDist) {
//         incr = 0;
//         createMedia(valX, valY - root.getBoundingClientRect().top, valX - oldIncrX, valY - oldIncrY);
//       }
      
//       oldIncrX = valX;
//       oldIncrY = valY;
//     };
    
//     root.addEventListener("mousemove", handleMouseMove);
    
//     return () => {
//       root.removeEventListener("mousemove", handleMouseMove);
//     };
//   }, []);

//   // Video play on scroll observer
//   useEffect(() => {
//     const videos = document.querySelectorAll("video");
//     const videoObserver = new IntersectionObserver(entries => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.play();
//         } else {
//           entry.target.pause();
//           entry.target.currentTime = 0;
//         }
//       });
//     }, { threshold: 0.25 });
    
//     videos.forEach(video => {
//       videoObserver.observe(video);
//     });
    
//     return () => {
//       videos.forEach(video => {
//         videoObserver.unobserve(video);
//       });
//     };
//   }, []);

//   // Video hover play effect
//   useEffect(() => {
//     const wrappers = document.querySelectorAll('[data-video-on-hover]');
    
//     wrappers.forEach(wrapper => {
//       const video = wrapper.querySelector('video');
//       const src = wrapper.getAttribute('data-video-src') || '';
//       if (!video || !src) return;
      
//       const handleMouseEnter = () => {
//         if (!video.getAttribute('src')) {
//           video.setAttribute('src', src);
//         }
//         wrapper.setAttribute('data-video-on-hover', 'active');
//         video.play().catch(err => console.warn('play on hover is blocked:', err));
//       };
      
//       const handleMouseLeave = () => {
//         wrapper.setAttribute('data-video-on-hover', 'not-active');
//         setTimeout(() => {
//           video.pause();
//           video.currentTime = 0;
//         }, 200);
//       };
      
//       wrapper.addEventListener('mouseenter', handleMouseEnter);
//       wrapper.addEventListener('mouseleave', handleMouseLeave);
      
//       return () => {
//         wrapper.removeEventListener('mouseenter', handleMouseEnter);
//         wrapper.removeEventListener('mouseleave', handleMouseLeave);
//       };
//     });
//   }, []);

//   return (
//     <div className="page-wrapper">
//       {/* Preloader */}
//       <div ref={preloaderRef} className="preloader" style={{ display: 'block', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999, backgroundColor: '#FAF4EC' }}>
//         <div className="preloader_content" style={{ position: 'relative', width: '100%', height: '100%' }}>
//           <div className="preloader_line" style={{ position: 'absolute', top: '50%', left: 0, width: '0%', height: '2px', backgroundColor: 'black', transition: 'width 1s ease' }}></div>
//           <div className="preloader__shapes">
//             <div className="preloader__fill-top"></div>
//             <div className="preloader__fill-bottom"></div>
//           </div>
//         </div>
//       </div>

//       {/* Global Styles as inline styles */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         /* Hide scrollbar */
//         ::-webkit-scrollbar { display: none; }
//         body { -ms-overflow-style: none; scrollbar-width: none; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
//         ::selection { background: #000; color: #fff; }
//         *:focus { outline: none; }
//         .lenis.lenis-smooth { scroll-behavior: auto !important; }
//         .preloader { transition: opacity 0.5s ease; }
//         @keyframes translateX { to { transform: translateX(-100%); } }
//         [data-css-marquee-list] { animation: translateX 30s linear infinite; animation-play-state: paused; }
//         .mwg_effect020 .trail-image { width: 15vw; position: absolute; object-fit: cover; z-index: 9999; pointer-events: none; }
//         .mwg_effect020 .medias img { width: 1px; height: 1px; position: absolute; visibility: hidden; }
//       ` }} />

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="modal is-contact" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.8)' }}>
//           <div className="modal-contact" style={{ backgroundColor: '#FAF4EC', borderRadius: '24px', padding: '32px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
//             <h2 className="heading-m" style={{ fontSize: '28px', fontWeight: 600, marginBottom: '24px' }}>Leave us a message</h2>
//             {formSubmitted ? (
//               <div className="form-notifcation w-form-done">
//                 <div className="form-notifcation_wrapper" style={{ textAlign: 'center', padding: '40px' }}>
//                   <h1 className="heading-style-64px-2" style={{ fontSize: '36px', marginBottom: '16px' }}>Thanks voor je bericht!</h1>
//                   <p>We hebben je bericht ontvangen en komen snel bij je terug. Get ready to get hyped 🔥.</p>
//                 </div>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit}>
//                 <div className="form-row">
//                   <div className="form-field-group" style={{ marginBottom: '16px' }}>
//                     <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Voor- en achternaam *</label>
//                     <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="form-input-field" style={{ width: '100%', padding: '12px', border: `1px solid ${formErrors.name ? '#FF4C24' : '#ccc'}`, borderRadius: '8px' }} placeholder="Wie ben je?" />
//                     {formErrors.name && <span style={{ color: '#FF4C24', fontSize: '12px', marginTop: '4px' }}>{formErrors.name}</span>}
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-field-group" style={{ marginBottom: '16px' }}>
//                     <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>E-mail *</label>
//                     <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-input-field" style={{ width: '100%', padding: '12px', border: `1px solid ${formErrors.email ? '#FF4C24' : '#ccc'}`, borderRadius: '8px' }} placeholder="Hoe kunnen we je bereiken?" />
//                     {formErrors.email && <span style={{ color: '#FF4C24', fontSize: '12px', marginTop: '4px' }}>{formErrors.email}</span>}
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-field-group" style={{ marginBottom: '16px' }}>
//                     <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Telefoonnummer <span style={{ fontSize: '12px', opacity: 0.6 }}>Optioneel</span></label>
//                     <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="form-input-field" style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} placeholder="Je telefoonnummer" />
//                   </div>
//                 </div>
//                 <div className="form-field-group is-text-area" style={{ marginBottom: '16px' }}>
//                   <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Bericht *</label>
//                   <textarea name="message" value={formData.message} onChange={handleInputChange} className="form-input-field is-text-area" style={{ width: '100%', padding: '12px', border: `1px solid ${formErrors.message ? '#FF4C24' : '#ccc'}`, borderRadius: '8px', minHeight: '100px' }} placeholder="Vertel ons wat je zoekt"></textarea>
//                   {formErrors.message && <span style={{ color: '#FF4C24', fontSize: '12px', marginTop: '4px' }}>{formErrors.message}</span>}
//                 </div>
//                 <div className="form-field-group" style={{ marginBottom: '16px' }}>
//                   <label className="w-checkbox radiocheck-field" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                     <input type="checkbox" name="privacy" checked={formData.privacy} onChange={handleInputChange} className="checkbox-input" />
//                     <span className="radiocheck-label is--small">Ik accepteer de <span className="text-style-link-2" style={{ textDecoration: 'underline' }}>Privacyvoorwaarden</span> *</span>
//                   </label>
//                   {formErrors.privacy && <span style={{ color: '#FF4C24', fontSize: '12px', marginTop: '4px', display: 'block' }}>{formErrors.privacy}</span>}
//                 </div>
//                 <div className="form-row is-submit" style={{ marginTop: '24px' }}>
//                   <button type="submit" className="button-default is-form" style={{ backgroundColor: '#000', color: '#fff', padding: '12px 24px', borderRadius: '999px', border: 'none', cursor: 'pointer' }}>
//                     Verstuur bericht
//                   </button>
//                   <div className="paragraph-regular text-weight-bold" style={{ marginTop: '16px' }}>
//                     Of bel <a href="tel:+31615337496" className="text-style-link" style={{ textDecoration: 'underline' }}>+31 6 1533 7496</a>
//                   </div>
//                 </div>
//                 {formError && <p style={{ color: '#FF4C24', marginTop: '16px', textAlign: 'center' }}>Something went wrong. Please check your inputs.</p>}
//               </form>
//             )}
//             <button onClick={() => setIsModalOpen(false)} className="modal-close" style={{ marginTop: '24px', padding: '8px 16px', backgroundColor: 'transparent', border: '1px solid #000', borderRadius: '999px', cursor: 'pointer' }}>Sluit</button>
//           </div>
//         </div>
//       )}

//       {/* Navigation */}
//       <nav className="nav" style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000, padding: '16px 32px', backgroundColor: '#FAF4EC' }}>
//         <div className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <a href="/" className="nav_logo" style={{ display: 'inline-block' }}>
//             <svg xmlns="http://www.w3.org/2000/svg" height="40" viewBox="0 0 208 84" fill="none">
//               <path d="M207.793 18.4091V68.8219C207.793 77.2049 200.998 84 192.615 84H7.46524C3.34207 84 0 80.6579 0 76.5348V37.5951C0 33.8732 2.69331 30.6933 6.36831 30.0829L186.384 0.251801C197.596 -1.60491 207.793 7.04266 207.793 18.4049" fill="#FAF4EC"></path>
//               <path d="M188.876 80.0646H55.9061V25.8317L186.618 5.34814C195.454 3.96521 203.444 10.7945 203.444 19.7408V65.4969C203.444 73.5427 196.922 80.0646 188.876 80.0646Z" fill="black"></path>
//               <path d="M71.2635 26.8177V47.2585L67.5415 47.5957V27.3683L59.9312 28.4866V76.7781L67.5415 76.7055V56.478L71.2635 56.2305V76.6714L79.3818 76.5945V25.6226L71.2635 26.8177Z" fill="white"></path>
//               <path d="M94.7092 23.3646L92.5452 42.7512L92.4427 44.4116L92.2378 44.4329L92.1354 42.7939L90.0055 24.0561L81.2256 25.3494L87.9482 58.2622V76.5134L96.8391 76.4323V57.75L104.142 21.9731L94.7092 23.3646Z" fill="white"></path>
//               <path d="M159.835 25.0207V13.7695L135.377 17.3719V76.0695L159.835 75.839V64.5921L147.179 65.0274V51.2238L159.101 50.4384V39.2854L147.179 40.3695V26.5701L159.835 25.0207Z" fill="white"></path>
//               <path d="M120.844 48.8506L116.226 49.2006V29.3018L120.844 28.7256V48.8506ZM105.943 21.7085V76.347L116.149 76.2488V58.5396L120.882 58.2878C127.071 57.9591 131.92 52.8457 131.92 46.6482V31.3805C131.92 24.2695 125.603 18.8146 118.565 19.8518L105.943 21.7128V21.7085Z" fill="white"></path>
//               <path d="M182.598 64.7713L176.494 64.9677V21.7768L182.598 21.0128V64.7713ZM162.993 13.3042V75.8091L185.769 75.5957C192.163 75.536 197.315 70.3372 197.315 63.9433V21.7469C197.315 14.636 190.998 9.18108 183.959 10.2183L162.989 13.3085L162.993 13.3042Z" fill="white"></path>
//               <path d="M21.5464 80.0646H34.7482V70.4738L27.1336 70.6957V59.8585L34.2873 59.4018V49.8835L27.1336 50.5494V39.7079L34.7482 38.739V29.1481L21.5464 31.214V80.0646Z" fill="black"></path>
//               <path d="M36.7714 28.828V38.4829L42.03 37.8128V80.0646H48.3812V37.0061L54.0239 36.289V26.1262L36.7714 28.828Z" fill="black"></path>
//               <path d="M14.2348 51.7488V41.2829L8.49394 42.0128V71.5152L14.2348 71.3488V62.6969L10.7092 62.8976V54.5146L19.5616 53.7634V80.0604H14.2391V77.3159L13.3128 78.225C12.1134 79.4031 10.5 80.0604 8.8226 80.0604H7.90491C5.48905 80.0604 3.53418 78.1012 3.53418 75.6896V39.0207C3.53418 36.1524 5.62563 33.7067 8.45978 33.2628L14.5165 32.3152C17.1671 31.9012 19.5659 33.95 19.5659 36.6305V51.2494L14.2433 51.7445L14.2348 51.7488Z" fill="black"></path>
//             </svg>
//           </a>
          
//           <div className={`navbar_menu ${isMenuOpen ? 'is-open' : ''}`} style={{ position: 'fixed', top: 0, right: isMenuOpen ? 0 : '-100%', width: '300px', height: '100vh', backgroundColor: '#FAF4EC', padding: '80px 32px 32px', transition: 'right 0.3s ease', zIndex: 999 }}>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <a href="/expertises" className="button-color-swoosh is-menu" style={{ fontSize: '24px', textDecoration: 'none', color: '#000' }}>Expertises</a>
//               <a href="/work" className="button-color-swoosh is-menu" style={{ fontSize: '24px', textDecoration: 'none', color: '#000' }}>Work</a>
//               <a href="/about" className="button-color-swoosh is-menu" style={{ fontSize: '24px', textDecoration: 'none', color: '#000' }}>About</a>
//               <a href="/contact" className="button-color-swoosh is-menu" style={{ fontSize: '24px', textDecoration: 'none', color: '#000' }}>Contact</a>
//               <button onClick={() => setIsModalOpen(true)} className="button-default is-nav-mobile" style={{ marginTop: '24px', padding: '12px 24px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', border: 'none', cursor: 'pointer' }}>Get Results</button>
//             </div>
//           </div>
          
//           <button 
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="navbar_menu-trigger" 
//             style={{ background: 'none', border: 'none', cursor: 'pointer', width: '30px', height: '20px', position: 'relative', zIndex: 1000 }}
//           >
//             <div className={`navbar_menu-line is-top ${isMenuOpen ? 'rotate-45' : ''}`} style={{ position: 'absolute', width: '100%', height: '2px', backgroundColor: '#000', top: 0, transition: 'transform 0.3s ease', transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></div>
//             <div className={`navbar_menu-line is-bottom ${isMenuOpen ? 'rotate--45' : ''}`} style={{ position: 'absolute', width: '100%', height: '2px', backgroundColor: '#000', bottom: 0, transition: 'transform 0.3s ease', transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></div>
//           </button>
          
//           <div className="hide-tablet-mobile">
//             <button onClick={() => setIsModalOpen(true)} className="button-default is-nav" style={{ padding: '8px 16px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', border: 'none', cursor: 'pointer' }}>Get Results</button>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-wrapper" style={{ marginTop: '80px' }}>
//         {/* Hero Section */}
//         <header ref={heroRef} id="section_hero" className="section_hero" style={{ padding: '40px 0' }}>
//           <div className="padding-global" style={{ padding: '0 32px' }}>
//             <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//               <div className="hero text-wrap-auto">
//                 <div className="hero-title" style={{ textAlign: 'center', marginBottom: '48px' }}>
//                   <h1 className="heading-xxl" style={{ fontSize: '64px', fontWeight: 600, marginBottom: '16px' }}>Get Hyped. Get Noticed. Get Results.</h1>
//                   <div className="max-width-60ch" style={{ maxWidth: '60ch', margin: '0 auto' }}>
//                     <p className="paragraph-l" style={{ fontSize: '20px', lineHeight: 1.4 }}>Klaar met gokken op content <br/>die niets oplevert?</p>
//                   </div>
//                 </div>
//                 <div className="mwg_effect025">
//                   <div className="container-col-12">
//                     <div className="container is-mwg_effect025" style={{ display: 'flex', justifyContent: 'center', gap: '-10vw', position: 'relative' }}>
//                       {/* Results Card 1 */}
//                       <div className="results-card theme-blue" style={{ backgroundColor: '#2B5B8C', borderRadius: '24px', padding: '24px', width: '280px', color: '#fff', position: 'relative' }}>
//                         <div className="results-card_content">
//                           <div className="results-card_title" style={{ fontSize: '48px', fontWeight: 700 }}>10M+</div>
//                           <div className="results-card_body">
//                             <h2 className="results-card_subtitle" style={{ fontSize: '18px', fontWeight: 600 }}>Organische views</h2>
//                             <div className="results-card_divider" style={{ height: '2px', backgroundColor: '#fff', margin: '12px 0' }}></div>
//                             <p className="results-card_paragraph">Groei door slimme content</p>
//                           </div>
//                         </div>
//                       </div>
//                       {/* Results Card 2 - Video */}
//                       <div className="results-card" style={{ width: '280px', borderRadius: '24px', overflow: 'hidden', position: 'relative' }}>
//                         <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/69c40296636e683096701cda_video-thumb-01.avif" alt="" className="image" style={{ width: '100%', height: 'auto' }} />
//                         <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Salontopper/Loop%20Salontopper.mp4" autoPlay className="video" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}></video>
//                       </div>
//                       {/* Results Card 3 */}
//                       <div className="results-card hide-mobile theme-green" style={{ backgroundColor: '#2B5C3B', borderRadius: '24px', padding: '24px', width: '280px', color: '#fff' }}>
//                         <div className="results-card_content">
//                           <div className="results-card_title" style={{ fontSize: '48px', fontWeight: 700 }}>30+</div>
//                           <div className="results-card_body">
//                             <h2 className="results-card_subtitle" style={{ fontSize: '18px', fontWeight: 600 }}>Merken geholpen</h2>
//                             <div className="results-card_divider" style={{ height: '2px', backgroundColor: '#fff', margin: '12px 0' }}></div>
//                             <p className="results-card_paragraph">Van start-up tot multinational</p>
//                           </div>
//                         </div>
//                       </div>
//                       {/* Results Card 4 - Video */}
//                       <div className="results-card hide-tablet-mobile" style={{ width: '280px', borderRadius: '24px', overflow: 'hidden', position: 'relative' }}>
//                         <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/69c402fa5b2a05b98200d317_video-thumb-02.avif" alt="" className="image" style={{ width: '100%', height: 'auto' }} />
//                         <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Petrol%20Head/petrolhead-loop.mp4" autoPlay className="video" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}></video>
//                       </div>
//                     </div>
//                   </div>
//                   <style dangerouslySetInnerHTML={{ __html: `
//                     @media (min-width: 992px) {
//                       .mwg_effect025 .results-card:not(:first-child) { margin: 0 0 0 -10vw; }
//                     }
//                     @media (min-width: 479px) and (max-width: 991px) {
//                       .mwg_effect025 .results-card:not(:first-child) { margin: 0 0 0 -5vw; }
//                     }
//                     @media (max-width: 478px) {
//                       .mwg_effect025 .results-card:not(:first-child) { margin: 0 0 0 -2.5vw; z-index: -1; }
//                     }
//                   ` }} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Intro Section */}
//         <section id="intro-home" className="section_intro" style={{ padding: '96px 0' }}>
//           <div className="padding-global" style={{ padding: '0 32px' }}>
//             <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//               <div className="grid-col-12" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
//                 <div className="margin-bottom margin-96px" style={{ gridColumn: 'span 12', marginBottom: '96px' }}>
//                   <h2 className="heading-m" style={{ fontSize: '28px', fontWeight: 500 }}>Wij maken content die opvalt. Die blijft hangen. Die jouw doelgroep raakt en jouw merk in beweging brengt. Snel, krachtig en energiek.</h2>
//                 </div>
//                 <div data-video="playpause" className="small-image" style={{ gridColumn: 'span 6' }}>
//                   <div className="show-mobile" style={{ display: 'block' }}>
//                     <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/New%20Reach/new-reach-loop.mp4" autoPlay className="video" style={{ width: '100%', borderRadius: '16px' }}></video>
//                   </div>
//                   <div className="hide-mobile">
//                     <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/6894757aa6dd3f84f6e463a2_Anniek%20Bril.webp" alt="" loading="lazy" className="image" style={{ width: '100%', borderRadius: '16px' }} />
//                   </div>
//                 </div>
//                 <div className="content-wrap" style={{ gridColumn: 'span 6' }}>
//                   <p className="paragraph-l" style={{ fontSize: '20px', lineHeight: 1.4, marginBottom: '24px' }}>We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo weet je precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit meer content zonder resultaat.</p>
//                   <div className="button-wrap">
//                     <a href="/about" className="button-default is-outline" style={{ display: 'inline-block', padding: '12px 24px', border: '1px solid #000', borderRadius: '999px', textDecoration: 'none', color: '#000' }}>Leer ons kennen</a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Expertises Section */}
//         <section ref={expertiseRef} id="expertises" className="section_expertises" style={{ padding: '0 32px 96px' }}>
//           <div className="padding-global" style={{ padding: '0' }}>
//             <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//               <div className="mwg_effect031">
//                 <div className="expertises-collection">
//                   <div className="expertises-list" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
//                     {/* Expertise 1: Social strategy */}
//                     <div className="expertise-slide" style={{ position: 'relative' }}>
//                       <div className="expertise-wrap" style={{ position: 'relative' }}>
//                         <div className="expertise-content theme-white" style={{ backgroundColor: '#fff', borderRadius: '32px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
//                           <div className="expertise-content_top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
//                             <div className="label">
//                               <div className="paragraph-m" style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Expertise</div>
//                             </div>
//                             <h2 className="expertise-content_heading" style={{ fontSize: '32px', fontWeight: 600 }}>Social strategy</h2>
//                             <div className="expertise-content_number" style={{ display: 'flex', gap: '4px', fontSize: '24px' }}>
//                               <div>0</div><div>1</div>
//                             </div>
//                           </div>
//                           <div className="expertise-content_img" style={{ marginBottom: '24px' }}>
//                             <div className="medium-image">
//                               <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4" autoPlay className="video" style={{ width: '100%', borderRadius: '16px' }}></video>
//                             </div>
//                           </div>
//                           <div className="expertise-content_bottom">
//                             <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Slimme strategie. Sterke start.</h3>
//                             <p className="paragraph-m" style={{ marginBottom: '24px' }}>We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.</p>
//                             <div className="button-wrap">
//                               <a href="/expertises/social-strategie" className="button-default" style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none' }}>Meer over social strategie</a>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     {/* Expertise 2: Content creation */}
//                     <div className="expertise-slide" style={{ position: 'relative' }}>
//                       <div className="expertise-wrap" style={{ position: 'relative' }}>
//                         <div className="expertise-content theme-pink" style={{ backgroundColor: '#FFE4E1', borderRadius: '32px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
//                           <div className="expertise-content_top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
//                             <div className="label">
//                               <div className="paragraph-m" style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Expertise</div>
//                             </div>
//                             <h2 className="expertise-content_heading" style={{ fontSize: '32px', fontWeight: 600 }}>Content creation</h2>
//                             <div className="expertise-content_number" style={{ display: 'flex', gap: '4px', fontSize: '24px' }}>
//                               <div>0</div><div>2</div>
//                             </div>
//                           </div>
//                           <div className="expertise-content_img" style={{ marginBottom: '24px' }}>
//                             <div className="medium-image">
//                               <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4" autoPlay className="video" style={{ width: '100%', borderRadius: '16px' }}></video>
//                             </div>
//                           </div>
//                           <div className="expertise-content_bottom">
//                             <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Content die opvalt en raakt.</h3>
//                             <p className="paragraph-m" style={{ marginBottom: '24px' }}>We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.</p>
//                             <div className="button-wrap">
//                               <a href="/expertises/content-creatie" className="button-default" style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none' }}>Meer over content creatie</a>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     {/* Expertise 3: Activation */}
//                     <div className="expertise-slide" style={{ position: 'relative' }}>
//                       <div className="expertise-wrap" style={{ position: 'relative' }}>
//                         <div className="expertise-content theme-green" style={{ backgroundColor: '#E0F7E8', borderRadius: '32px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
//                           <div className="expertise-content_top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
//                             <div className="label">
//                               <div className="paragraph-m" style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Expertise</div>
//                             </div>
//                             <h2 className="expertise-content_heading" style={{ fontSize: '32px', fontWeight: 600 }}>Activation</h2>
//                             <div className="expertise-content_number" style={{ display: 'flex', gap: '4px', fontSize: '24px' }}>
//                               <div>0</div><div>3</div>
//                             </div>
//                           </div>
//                           <div className="expertise-content_img" style={{ marginBottom: '24px' }}>
//                             <div className="medium-image">
//                               <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4" autoPlay className="video" style={{ width: '100%', borderRadius: '16px' }}></video>
//                             </div>
//                           </div>
//                           <div className="expertise-content_bottom">
//                             <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Zichtbaar waar en wanneer het telt.</h3>
//                             <p className="paragraph-m" style={{ marginBottom: '24px' }}>De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.</p>
//                             <div className="button-wrap">
//                               <a href="/expertises/activatie" className="button-default" style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none' }}>Meer over activatie</a>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     {/* Expertise 4: Data */}
//                     <div className="expertise-slide" style={{ position: 'relative' }}>
//                       <div className="expertise-wrap" style={{ position: 'relative' }}>
//                         <div className="expertise-content theme-blue" style={{ backgroundColor: '#D6E6F5', borderRadius: '32px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
//                           <div className="expertise-content_top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
//                             <div className="label">
//                               <div className="paragraph-m" style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Expertise</div>
//                             </div>
//                             <h2 className="expertise-content_heading" style={{ fontSize: '32px', fontWeight: 600 }}>Data</h2>
//                             <div className="expertise-content_number" style={{ display: 'flex', gap: '4px', fontSize: '24px' }}>
//                               <div>0</div><div>4</div>
//                             </div>
//                           </div>
//                           <div className="expertise-content_img" style={{ marginBottom: '24px' }}>
//                             <div className="medium-image">
//                               <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4" autoPlay className="video" style={{ width: '100%', borderRadius: '16px' }}></video>
//                             </div>
//                           </div>
//                           <div className="expertise-content_bottom">
//                             <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Inzichten die impact maken.</h3>
//                             <p className="paragraph-m" style={{ marginBottom: '24px' }}>We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.</p>
//                             <div className="button-wrap">
//                               <a href="/expertises/data" className="button-default" style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none' }}>Meer over data</a>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Selected Work Section */}
//         <section ref={selectedWorkRef} className="section_selected-work" style={{ padding: '96px 0' }}>
//           <div className="padding-global" style={{ padding: '0 32px' }}>
//             <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//               <div className="sw_wrapper">
//                 <div className="container-col-10" style={{ marginBottom: '48px' }}>
//                   <div className="max-width-col-06" style={{ maxWidth: '600px' }}>
//                     <div className="content-wrap">
//                       <h2 className="heading-xl" style={{ fontSize: '48px', fontWeight: 600, marginBottom: '16px' }}><strong>Content dat scoort.</strong></h2>
//                       <p className="paragraph-l" style={{ fontSize: '20px', marginBottom: '24px' }}>Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. Met creatieve content die werkt en het verschil maakt.</p>
//                       <div className="button-wrap">
//                         <a href="/work" className="button-default is-outline" style={{ display: 'inline-block', padding: '12px 24px', border: '1px solid #000', borderRadius: '999px', textDecoration: 'none', color: '#000' }}>Bekijk al ons werk</a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="container-col-12">
//                   <div className="sw-collection">
//                     <div className="sw-list" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
//                       {/* Work Item 1 - Bullit */}
//                       <div className="sw-item">
//                         <a data-video-on-hover="not-active" data-video-src="https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4" href="/work/bullit" className="sw-card" style={{ display: 'block', backgroundColor: '#E63946', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none' }}>
//                           <div className="sw-card_video" style={{ position: 'relative', paddingBottom: '56.25%' }}>
//                             <img alt="Bullit" loading="lazy" src="https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif" className="video-card_placeholder hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
//                             <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4" className="video-card_video hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0 }}></video>
//                           </div>
//                           <div className="sw-card_wrap" style={{ padding: '24px' }}>
//                             <div className="sw-card_content">
//                               <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>Van nul naar vol, binnen 3 weken</h3>
//                               <div className="label is-sw" style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '999px' }}>
//                                 <div className="paragraph-regular" style={{ color: '#fff' }}>Bullit</div>
//                               </div>
//                             </div>
//                           </div>
//                         </a>
//                       </div>
//                       {/* Work Item 2 - Roasta */}
//                       <div className="sw-item">
//                         <a data-video-on-hover="not-active" data-video-src="https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4" href="/work/roasta" className="sw-card" style={{ display: 'block', backgroundColor: '#2B5B8C', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none' }}>
//                           <div className="sw-card_video" style={{ position: 'relative', paddingBottom: '56.25%' }}>
//                             <img alt="Roasta" loading="lazy" src="https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif" className="video-card_placeholder hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
//                             <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4" className="video-card_video hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0 }}></video>
//                           </div>
//                           <div className="sw-card_wrap" style={{ padding: '24px' }}>
//                             <div className="sw-card_content">
//                               <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>Zacht in smaak, sterk in beeld</h3>
//                               <div className="label is-sw" style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '999px' }}>
//                                 <div className="paragraph-regular" style={{ color: '#fff' }}>Roasta</div>
//                               </div>
//                             </div>
//                           </div>
//                         </a>
//                       </div>
//                       {/* Work Item 3 - Loco */}
//                       <div className="sw-item">
//                         <a data-video-on-hover="not-active" data-video-src="https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4" href="/work/loco-loco" className="sw-card" style={{ display: 'block', backgroundColor: '#2B5C3B', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none' }}>
//                           <div className="sw-card_video" style={{ position: 'relative', paddingBottom: '56.25%' }}>
//                             <img alt="Loco" loading="lazy" src="https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif" className="video-card_placeholder hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
//                             <video muted loop webkit-playsinline playsinline src="https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4" className="video-card_video hide-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0 }}></video>
//                           </div>
//                           <div className="sw-card_wrap" style={{ padding: '24px' }}>
//                             <div className="sw-card_content">
//                               <h3 className="heading-xs" style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>Content die écht smaakt (en raakt)</h3>
//                               <div className="label is-sw" style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '999px' }}>
//                                 <div className="paragraph-regular" style={{ color: '#fff' }}>Loco</div>
//                               </div>
//                             </div>
//                           </div>
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Clients Section */}
//         <section ref={clientsRef} className="section_clients" style={{ padding: '128px 0' }}>
//           <div className="padding-global" style={{ padding: '0 32px' }}>
//             <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//               <div className="padding-bottom padding-72px" style={{ marginBottom: '72px' }}>
//                 <div className="max-width-640px">
//                   <h2 className="heading-m" style={{ fontSize: '28px', fontWeight: 600 }}>These brands got hyped.</h2>
//                 </div>
//               </div>
//               <div className="mwg_effect008">
//                 <div className="clients-marquee-container" style={{ display: 'flex', gap: '1vw', cursor: 'grab', userSelect: 'none', width: 'max-content' }}>
//                   {['Bullit Digital', 'Morssinkhof', 'Salontopper', 'Seesing Flex', 'Graafschap College', 'Fides', 'SRHK', 'KNLTB', 'THO', 'De Talententuin', 'ZCLV'].map((client, idx) => (
//                     <div key={idx} className="client-card" style={{ padding: '16px 24px', backgroundColor: '#f0ece5', borderRadius: '16px', minWidth: '180px', textAlign: 'center' }}>
//                       <span style={{ fontWeight: 500 }}>{client}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Footer */}
//         <div className="footer">
//           <section className="section_footer" style={{ backgroundColor: '#EAE4D8', padding: '96px 0 0' }}>
//             <div className="padding-global" style={{ padding: '0 32px' }}>
//               <div className="container-col-12" style={{ maxWidth: '1400px', margin: '0 auto' }}>
//                 <div className="cs-footer">
//                   <div className="cs-footer-cta" style={{ textAlign: 'center', marginBottom: '64px' }}>
//                     <h2 className="heading-xxl" style={{ fontSize: '64px', fontWeight: 600, marginBottom: '32px' }}>Let’s Get Hyped!</h2>
//                     <div className="button-group is-footer" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
//                       <a href="mailto:info@gethyped.nl" className="button-default is-outline" style={{ display: 'inline-block', padding: '12px 24px', border: '1px solid #000', borderRadius: '999px', textDecoration: 'none', color: '#000' }}>Mail ons direct</a>
//                       <button onClick={() => setIsModalOpen(true)} className="button-default is-form" style={{ padding: '12px 24px', backgroundColor: '#000', color: '#fff', borderRadius: '999px', border: 'none', cursor: 'pointer' }}>Get Results</button>
//                     </div>
//                   </div>
                  
//                   <div className="cs-footer-info-wrapper" style={{ backgroundColor: '#000', color: '#fff', borderRadius: '32px', overflow: 'hidden' }}>
//                     <div className="padding-global" style={{ padding: '48px 32px' }}>
//                       <div className="footer-info" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
//                         <div className="footer_links">
//                           <div className="footer_sitemap" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                             <a href="/expertises" style={{ color: '#fff', textDecoration: 'none' }}>Expertises</a>
//                             <a href="/work" style={{ color: '#fff', textDecoration: 'none' }}>Work</a>
//                             <a href="/about" style={{ color: '#fff', textDecoration: 'none' }}>About</a>
//                             <a href="/contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
//                           </div>
//                         </div>
//                         <div className="footer-col is-socials">
//                           <div className="footer-label" style={{ marginBottom: '16px' }}>
//                             <div className="paragraph-regular text-weight-bold">Follow us</div>
//                           </div>
//                           <div className="social-icon-group" style={{ display: 'flex', gap: '16px' }}>
//                             <a href="https://www.linkedin.com/company/gethypednl/" target="_blank" style={{ color: '#fff' }}>LinkedIn</a>
//                             <a href="https://www.tiktok.com/@gethyped.nl" target="_blank" style={{ color: '#fff' }}>TikTok</a>
//                             <a href="https://www.instagram.com/gethyped.nl/" target="_blank" style={{ color: '#fff' }}>Instagram</a>
//                             <a href="https://www.youtube.com/@gethypednl" target="_blank" style={{ color: '#fff' }}>YouTube</a>
//                           </div>
//                         </div>
//                         <div className="footer_contact">
//                           <div className="footer-label" style={{ marginBottom: '16px' }}>
//                             <div className="paragraph-regular text-weight-bold">Contact</div>
//                           </div>
//                           <a href="mailto:info@gethyped.nl" style={{ display: 'block', color: '#fff', textDecoration: 'none', marginBottom: '8px' }}>info@gethyped.nl</a>
//                           <a href="tel:+31615337496" style={{ display: 'block', color: '#fff', textDecoration: 'none', marginBottom: '16px' }}>+31 6 1533 7496</a>
//                           <div className="footer-label" style={{ marginBottom: '16px' }}>
//                             <div className="paragraph-regular text-weight-bold">Adres</div>
//                           </div>
//                           <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Beltrumsestraat 6, <br/>7141 AL Groenlo</a>
//                         </div>
//                       </div>
//                       <div className="footer-credits" style={{ marginTop: '48px', textAlign: 'center', fontSize: '12px', opacity: 0.7 }}>
//                         <div>© <span current-year="true">2025</span> Get Hyped</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
          
//           {/* Mouse Trail Effect Container */}
//           <section className="mwg_effect020" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
//             <div className="medias" style={{ display: 'none' }}>
//               <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3404e57460370b97757c_7719b29e960423bac19acd325c901392_gh-logo-blue.svg" alt="" />
//               <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415233f03ab6c1143fa_gh-logo-pink.svg" alt="" />
//               <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415e192971624995445_gh-logo-green.svg" alt="" />
//               <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415b3eecf81e4b1d9a7_gh-logo-red.svg" alt="" />
//             </div>
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;








import React, { useEffect, useState } from 'react';
// import Preloader from './components/layout/Preloader';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Intro from './components/home/Intro';
import Expertises from './components/home/Expertises';
import SelectedWork from './components/home/SelectedWork';
import Clients from './components/home/Clients';
import Modal from './components/ui/Modal';
import { useModal } from './hooks/useModal';
import { useVideoPlayback } from './hooks/useVideoPlayback';
import { useMouseTrail } from './hooks/useMouseTrail';
import './styles/globals.css'

const App = () => {
  const [gsapLoaded, setGsapLoaded] = useState(false);
  
  useVideoPlayback();
  useMouseTrail();

  // Load GSAP from CDN
  useEffect(() => {
    if (window.gsap) {
      setGsapLoaded(true);
      return;
    }

    const loadGSAP = async () => {
      // Load GSAP core
      const gsapScript = document.createElement('script');
      gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
      document.head.appendChild(gsapScript);
      
      await new Promise(resolve => { gsapScript.onload = resolve; });
      
      // Load Observer plugin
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
      

      
      {/* Mouse Trail Container */}
      <div className="mwg_effect020 fixed inset-0 pointer-events-none z-[9999]">
        <div className="medias hidden">
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3404e57460370b97757c_7719b29e960423bac19acd325c901392_gh-logo-blue.svg" alt="" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415233f03ab6c1143fa_gh-logo-pink.svg" alt="" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415e192971624995445_gh-logo-green.svg" alt="" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415b3eecf81e4b1d9a7_gh-logo-red.svg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default App;