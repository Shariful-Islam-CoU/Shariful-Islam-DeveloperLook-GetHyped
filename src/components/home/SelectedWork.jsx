// import React, { useRef } from 'react';
// import { useGSAP } from '../../hooks/useGSAP';

// const SelectedWork = () => {
//   const workRef = useRef(null);
  
//   useGSAP(() => {
//     if (!window.gsap || !window.ScrollTrigger || !workRef.current) return;
    
//     // ডেস্কটপে প্যারাল্যাক্স ইফেক্ট বজায় রাখা হলো
//     if (window.innerWidth > 768) {
//       const items = workRef.current.querySelectorAll(".sw-item");
//       items.forEach((item, index) => {
//         const speed = (index + 1) * 60; // কার্ডগুলো স্ক্রলের সময় হালকা মুভ করবে
//         window.gsap.to(item, {
//           y: -speed,
//           ease: "none",
//           scrollTrigger: {
//             trigger: workRef.current,
//             start: "top bottom",
//             end: "bottom top",
//             scrub: true,
//           }
//         });
//       });
//     }
//   }, []);

//   const workItems = [
//     {
//       title: 'Van nul naar vol, binnen 3 weken',
//       brand: 'Bullit',
//       video: 'https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4',
//       thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif',
//       borderColor: 'border-[#FA5424]',
//       badgeColor: 'bg-[#FA5424]',
//       marginTop: 'mt-0', // প্রথম কার্ড নরমাল থাকবে
//       link: '/work/bullit'
//     },
//     {
//       title: 'Zacht in smaak, sterk in beeld',
//       brand: 'Roasta',
//       video: 'https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4',
//       thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif',
//       borderColor: 'border-[#0D8DFF]',
//       badgeColor: 'bg-[#0D8DFF]',
//       marginTop: 'md:-mt-[80px]', // দ্বিতীয় কার্ড ১০০ পিক্সেল নিচে নামবে
//       link: '/work/roasta'
//     },
//     {
//       title: 'Content die écht smaakt (en raakt)',
//       brand: 'Loco',
//       video: 'https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4',
//       thumb: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif',
//       borderColor: 'border-[#33C791]',
//       badgeColor: 'bg-[#33C791]',
//       marginTop: 'md:-mt-[160px]', // তৃতীয় কার্ড ২০০ পিক্সেল নিচে নামবে
//       link: '/work/loco-loco'
//     }
//   ];

//   return (
//     <section ref={workRef} className="py-24 bg-[#F8F5F0]">
//       <div className="px-8 max-w-[1400px] mx-auto">
        
//         {/* Header Section */}
//         <div className="mb-24 flex flex-col md:flex-row justify-between items-start gap-8">
//           <div className="max-w-[550px] md:ml-20">
//             <h2 className="text-6xl md:text-8xl font-bold mb-6">Content dat scoort.</h2>
//             <p className="text-xl md:text-2xl font-semibold leading-snug text-black">
//               Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. 
//               Met creatieve content die werkt en het verschil maakt.
//             </p>
//             <button className="group mt-8 border-2 border-black flex flex-row items-center bg-white px-5 py-2 rounded-xl transition-all hover:-rotate-3 hover:scale-105">
//               <span className="font-bold text-sm mr-3">Bekijk al ons werk</span>
//               <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black text-white">→</div>
//             </button>
//           </div>
//         </div>
        
//         {/* Cards Grid with Margin Logic */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-20 ml-16 mr-16 items-start">
//           {workItems.map((item, idx) => (
//             <div 
//               key={idx} 
//               className={`sw-item relative w-full aspect-[3/4.2] rounded-[2rem] border-[8px] ${item.borderColor} overflow-hidden shadow-2xl group cursor-pointer ${item.marginTop}`}
//             >
//               <a href={item.link} className="block w-full h-full relative">
//                 {/* Background Media */}
//                 <img src={item.thumb} alt={item.brand} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
//                 <video muted loop playsInline autoPlay src={item.video} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//                 {/* Info Badge (Slanted Look) */}
//                 <div className={`absolute bottom-5 left-5 right-5 ${item.badgeColor} p-6 rounded-3xl transform transition-transform duration-500 group-hover:translate-y-[-8px]`}>
//                   <div className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg">
//                     <span className="text-black font-bold rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300 text-lg">→</span>
//                   </div>
                  
//                   <h3 className="text-white text-xl md:text-2xl font-extrabold leading-tight pr-10 mb-4">
//                     {item.title}
//                   </h3>
                  
//                   <div className="inline-block px-4 py-1 bg-white/25 backdrop-blur-md rounded-xl text-white text-[10px] font-black uppercase tracking-widest">
//                     {item.brand}
//                   </div>
//                 </div>
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SelectedWork;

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
    <section ref={workRef} className="py-24 bg-[#F8F5F0]">
      <div className="px-8 max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-[550px] md:ml-20">
            <h2 className="text-6xl md:text-8xl font-bold mb-6">Content dat scoort.</h2>
            <p className="text-xl md:text-2xl font-semibold leading-snug text-black">
              Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. 
              Met creatieve content die werkt en het verschil maakt.
            </p>
            <button className="group mt-8 border-2 border-black flex flex-row items-center bg-white px-5 py-2 rounded-xl transition-all hover:-rotate-3 hover:scale-105">
              <span className="font-bold text-sm mr-3">Bekijk al ons werk</span>
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black text-white">→</div>
            </button>
          </div>
        </div>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 ml-16 mr-16 items-start">
          {workItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`sw-item relative w-full aspect-[3/4.2] rounded-[2rem] border-[8px] ${item.borderColor} overflow-hidden shadow-2xl group cursor-pointer ${item.marginTop}`}
            >
              <a href={item.link} className="block w-full h-full relative">
                
                {/* Background Media */}
                <img src={item.thumb} alt={item.brand} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <video muted loop playsInline autoPlay src={item.video} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* --- ট্রাপিজিয়াম ইনফো বক্স (Badge) --- */}
                <div 
                  className={`absolute m-4 rounded-3xl bottom-0 left-0 right-0 ${item.badgeColor} p-8 pt-12 transform transition-transform duration-500 group-hover:translate-y-[-5px]`}
                  style={{ 
                    // clip-path: উপরে বাম দিক থেকে শুরু হয়ে ডান দিকে একটু ঢালু হয়ে নিচে নেমেছে (Trapezoid effect)
                    clipPath: 'polygon(0 25%, 100% 0, 100% 100%, 0 100%)'
                  }}
                >
                  {/* Arrow Icon - ছবির মতো সাদা সার্কেল */}
                  <div className="absolute top-4 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:rotate-45">
                    <span className="text-black font-bold text-xl">↗</span>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-white text-lg md:text-xl font-extrabold leading-tight mb-4 pr-10">
                      {item.title}
                    </h3>
                    
                    <div className="inline-block  px-4  bg-white/20 backdrop-blur-md rounded-lg text-white   tracking-widest">
                      {item.brand}
                    </div>
                  </div>
                </div>
                {/* --- ট্রাপিজিয়াম বক্স শেষ --- */}

              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;