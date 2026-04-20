import { useEffect } from 'react';

export const useMouseTrail = () => {
  useEffect(() => {
    const root = document.querySelector('.mwg_effect020');
    if (!root) return;
    
    const images = [];
    root.querySelectorAll('.medias img').forEach(image => {
      images.push(image.getAttribute('src'));
    });
    
    let incr = 0;
    let oldIncrX = 0;
    let oldIncrY = 0;
    const resetDist = window.innerWidth / 3;
    let indexImg = 0;
    
    const createMedia = (x, y, deltaX, deltaY) => {
      const image = document.createElement("img");
      image.setAttribute('src', images[indexImg]);
      image.className = 'trail-image';
      image.style.cssText = 'position: absolute; pointer-events: none; z-index: 9999; width: 15vw; object-fit: cover;';
      root.appendChild(image);
      
      const tl = window.gsap.timeline({
        onComplete: () => {
          if (image && image.remove) image.remove();
          if (tl && tl.kill) tl.kill();
        }
      });
      
      tl.fromTo(image, {
        xPercent: -50 + (Math.random() - 0.5) * 80,
        yPercent: -50 + (Math.random() - 0.5) * 10,
        scaleX: 1.3,
        scaleY: 1.3
      }, {
        scaleX: 1,
        scaleY: 1,
        ease: 'elastic.out(2, 0.6)',
        duration: 0.6
      });
      
      tl.fromTo(image, { x, y, rotation: (Math.random() - 0.5) * 20 }, {
        x: '+=' + deltaX * 4,
        y: '+=' + deltaY * 4,
        rotation: (Math.random() - 0.5) * 20,
        ease: 'power4.out',
        duration: 1.5
      }, '<');
      
      tl.to(image, { duration: 0.3, scale: 0.5, delay: 0.1, ease: 'back.in(1.5)' });
      
      indexImg = (indexImg + 1) % images.length;
    };
    
    const handleMouseMove = (e) => {
      if (oldIncrX === 0 && oldIncrY === 0) {
        oldIncrX = e.clientX;
        oldIncrY = e.clientY;
        return;
      }
      
      const valX = e.clientX;
      const valY = e.clientY;
      
      incr += Math.abs(valX - oldIncrX) + Math.abs(valY - oldIncrY);
      
      if (incr > resetDist) {
        incr = 0;
        createMedia(valX, valY - root.getBoundingClientRect().top, valX - oldIncrX, valY - oldIncrY);
      }
      
      oldIncrX = valX;
      oldIncrY = valY;
    };
    
    root.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      root.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
};