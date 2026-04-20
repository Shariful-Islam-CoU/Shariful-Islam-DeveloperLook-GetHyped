import React, { useState } from 'react';
import Button from '../ui/Button';

const Intro = () => {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <section className="py-24">
      <div className="px-8 max-w-[1400px] mx-auto">
          <div className="lg:col-span-2 mb-12 ml-28">
            <h2 className="text-5xl font-semibold">
              Wij maken content die opvalt. Die <br/>blijft hangen. Die jouw doelgroep <br/>raakt en jouw merk in beweging <br/>brengt. Snel, krachtig en energiek.
            </h2>
          </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div>
            <img 
              src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/6894757aa6dd3f84f6e463a2_Anniek%20Bril.webp" 
              className=" h-[265px] rounded-2xl"
            />
          </div>
          
          <div className='flex flex-col justify-end'>
            <p className="text-xl mb-2 font-semibold ">
              We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo weet je precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit meer content zonder resultaat.
            </p>
          <div className="hidden lg:block z-10 mt-4">
            <button
              className="group relative flex flex-row border-2 border-black pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
            >
              <span className="font-semibold text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
              Leer ons kennen
              </span>
              <div className="pr-1.5 pl-1.5 items-center flex rounded-lg bg-black transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
                <p className='text-[#ffffff] '>→</p>
              </div>
            </button>
          </div>
          </div>


          {/* <div>
            <div>
              <p>🡳</p>
            </div>
          </div> */}



    <div className="flex justify-center items-end">
      <div 
        className="relative w-8 h-8 border-2 border-black rounded-lg cursor-pointer overflow-hidden bg-white hover:bg-gray-50 transition-colors duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Current arrow that goes down on hover */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isHovered ? 'translate-y-full' : 'translate-y-0'
          }`}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            color='#FA5424'
          >
           <polyline points="12 5 12 19" />
            <polyline points="5 12 12 19 19 12" />
          </svg>
        </div>
        
        {/* New arrow that comes from up on hover */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isHovered ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            color='#FA5424'
          >
            <polyline points="12 5 12 19" />
            <polyline points="5 12 12 19 19 12" />
          </svg>
        </div>
      </div>
    </div>




        </div>
      </div>
    </section>
  );
};

export default Intro;