import React, { useEffect, useRef, useState } from 'react';
import Button from '../ui/Button';
import fire from '../../assets/fire.png'
import mail from '../../assets/mail.png'
import lineked_in from '../../assets/linked_in.png'
import tiktok from '../../assets/tiktok.png'
import instagram from '../../assets/instagram.png'
import youtube from '../../assets/youtube.png'
import logo from '../../assets/logo.png'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navLinks = [
    { href: '/', label: 'Expertises' },
    { href: '/', label: 'Work' },
    { href: '/', label: 'About' },
    { href: '/', label: 'Contact' },
  ];

  const images=[
    "https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3404e57460370b97757c_7719b29e960423bac19acd325c901392_gh-logo-blue.svg",
    "https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415233f03ab6c1143fa_gh-logo-pink.svg",
    "https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415e192971624995445_gh-logo-green.svg",
    "https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415b3eecf81e4b1d9a7_gh-logo-red.svg"
  ]


  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [imgIndex, setImgIndex] = useState(0);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  const timerRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    setMousePos({ x: clientX, y: clientY });
    setIsVisible(true); 

    const distance = Math.hypot(clientX - lastPos.x, clientY - lastPos.y);
    if (distance > 70) {
      setImgIndex((prev) => (prev + 1) % images.length);
      setLastPos({ x: clientX, y: clientY });
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 200); 
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);


  return (
    <footer className="bg-[#F2EDE4] pt-32 pb-10 font-sans relative overflow-hidden"
    
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsVisible(false)}
    >

        <div 
        className={`fixed pointer-events-none z-50 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-50%, -50%)`,
        }}
      >
        <img 
          src={images[imgIndex]} 
          alt="floating logo" 
          className="w-32 h-auto" 
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">

        <div className="text-center mb-40">
          <h2 className="text-7xl md:text-8xl text-[#161616] font-bold mb-10 tracking-tight">
            Let's Get Hyped!
          </h2>
          <div className="flex gap-4 justify-center items-center">
            <Button 
              text={"Mail ons direct"} 
              textColor={"#161616"} 
              borderColor={"#161616"}   
              background={"#ffffff"} 
              iconBackground={"#161616"} 
              icon={mail} 
              variant="primary"
            />
            <Button 
              text={"Get Results"} 
              textColor={"#ffffff"}   
              background={"#FA5424"} 
              iconBackground={"#ffffff"} 
              icon={fire} 
              variant="primary"
            />
          </div>
        </div>

        <div className="relative bg-[#E8E2D6] rounded-tl-[20px] rounded-tr-[20px] p-6 md:p-10 flex flex-col md:flex-row justify-between items-end md:items-start">
          
          <div className="absolute -bottom-0 left-2">
            <img src={logo} alt="Get Hyped Logo" width={300} height={100} className="transform " />
          </div>

          <div className="flex flex-col gap-4 md:ml-auto mt-10 ">

          <div className="flex gap-2 rounded-lg p-1 shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-1 md:px-2 py-1.5 md:py-2 text-sm md:text-base font-bold overflow-hidden group"
              >
                <span className="rounded-lg absolute inset-0 flex items-center justify-center bg-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-full">
                  {link.label}
                </span>
                <span className="rounded-lg absolute inset-0 flex items-center justify-center text-white bg-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] translate-y-full group-hover:translate-y-0">
                  {link.label}
                </span>
                <span className="invisible">{link.label}</span>
              </a>
            ))}
          </div>
      

            <div className="flex items-center gap-4 justify-end">
              <span className="font-bold text-[#161616]">Follow us</span>
              <div className="flex gap-3">
                {[lineked_in, tiktok, instagram, youtube].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#161616] hover:scale-110 hover:text-white transition-all">
                    <img src={Icon} alt="social icon" className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="flex gap-8 text-xs text-[#161616]/60 mt-4 justify-end">
                <span>© {currentYear} Get Hyped</span>
                <span className='hover:text-[#FA5424]'> © Design by Dylan</span>
            </div>
          </div>

          <div className="text-[#161616] text-right md:w-64 mt-10">
            <div className="mb-6">
              <h4 className="font-bold mb-1">Contact</h4>
              <a href="mailto:info@gethyped.nl" className="block hover:text-[#FA5424]">info@gethyped.nl</a>
              <a href="tel:+31615337496" className="block hover:text-[#FA5424]">+31 6 1533 7496</a>
            </div>
            
            <div className="mb-6">
              <h4 className="font-bold mb-1">Adres</h4>
              <p className="leading-tight hover:text-[#FA5424] cursor-pointer">
                Beltrumsestraat 6,<br />
                7141 AL Groenlo
              </p>
            </div>

            <a href="/privacy" className="text-xs opacity-60 hover:text-[#FA5424] cursor-pointer">Privacyvoorwaarden</a>
          </div>

          <div className="absolute -top-12 right-12 w-24 h-24 bg-[#E8B9D6] rounded-full flex items-center justify-center border-2 border-dashed border-black animate-spin-slow">
             <div className="text-center font-bold leading-none">
                <div className="text-xl">GH</div>
             </div>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;

