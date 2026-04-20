import React, { useState } from 'react';
import Button from '../ui/Button';

const Intro = () => {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <section className="py-12 md:py-24">
      <div className="px-4 md:px-8 max-w-[1400px] mx-auto">
          <div className="lg:col-span-2 mb-8 md:mb-12 lg:ml-28">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Wij maken content die opvalt. Die <br/>blijft hangen. Die jouw doelgroep <br/>raakt en jouw merk in beweging <br/>brengt. Snel, krachtig en energiek.
            </h2>
          </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          <div>
            <img 
              src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/6894757aa6dd3f84f6e463a2_Anniek%20Bril.webp" 
              className="h-48 md:h-[265px] w-full object-cover rounded-2xl"
            />
          </div>
          
          <div className='flex flex-col justify-end mt-4 lg:mt-0'>
            <p className="text-base md:text-xl mb-4 md:mb-2 font-semibold ">
              We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo weet je precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit meer content zonder resultaat.
            </p>
            <Button
              text={"Leer ons kennen"} 
              textColor={"#161616"} 
              borderColor={"#161616"}   
              background={"#ffffff"} 
              iconBackground={"#161616"} 
              iconText={"→"}
              iconTextColor={"#ffffff"}
              variant="primary"
            />
          </div>


          <div className="flex justify-center items-end">
            <div 
              className="relative w-8 h-8 border-2 border-black rounded-lg cursor-pointer overflow-hidden bg-white hover:bg-gray-50 transition-colors duration-300"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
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