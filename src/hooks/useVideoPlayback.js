import { useEffect } from 'react';

export const useVideoPlayback = () => {
  useEffect(() => {
    const videos = document.querySelectorAll("video");
    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.play();
        } else {
          entry.target.pause();
          entry.target.currentTime = 0;
        }
      });
    }, { threshold: 0.25 });
    
    videos.forEach(video => videoObserver.observe(video));
    
    return () => {
      videos.forEach(video => videoObserver.unobserve(video));
    };
  }, []);
  
  useEffect(() => {
    const wrappers = document.querySelectorAll('[data-video-on-hover]');
    
    wrappers.forEach(wrapper => {
      const video = wrapper.querySelector('video');
      const src = wrapper.getAttribute('data-video-src') || '';
      if (!video || !src) return;
      
      const handleMouseEnter = () => {
        if (!video.getAttribute('src')) video.setAttribute('src', src);
        wrapper.setAttribute('data-video-on-hover', 'active');
        video.play().catch(err => console.warn('play on hover is blocked:', err));
      };
      
      const handleMouseLeave = () => {
        wrapper.setAttribute('data-video-on-hover', 'not-active');
        setTimeout(() => {
          video.pause();
          video.currentTime = 0;
        }, 200);
      };
      
      wrapper.addEventListener('mouseenter', handleMouseEnter);
      wrapper.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        wrapper.removeEventListener('mouseenter', handleMouseEnter);
        wrapper.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);
};
