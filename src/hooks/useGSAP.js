import { useEffect } from 'react';

export const useGSAP = (callback, dependencies = []) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.gsap) {
        callback();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, dependencies);
};