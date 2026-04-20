// import React from 'react';
// import Button from '../ui/Button';
// import fire from '../../assets/fire.png'
// import mail from '../../assets/mail.png'

// const Footer = ({ onModalOpen }) => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className=" pt-60">
//       <div className="px-8 max-w-[1400px] mx-auto">
//         {/* CTA Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-8xl text-[#161616] font-semibold mb-8">Let's Get Hyped!</h2>
//           <div className="flex gap-4 justify-center flex-wrap">

//             <Button text={"Mail ons direct"} textColor={"#161616"} borderColor={"#161616"}  background={"#ffffff"} iconBackground={"#161616"} icon={mail} variant="primary"/>
//             <Button text={"Get Results"} textColor={"#ffffff"}  background={"#FA5424"} iconBackground={"#ffffff"} icon={fire} variant="primary"/>
              

//           </div>
//         </div>

//         {/* Footer Info */}
//         <div className="bg-black text-white rounded-3xl overflow-hidden">
//           <div className="p-8 lg:p-12">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {/* Sitemap */}
//               <div className="flex flex-col gap-4">
//                 <a href="/expertises" className="text-white no-underline hover:opacity-80">Expertises</a>
//                 <a href="/work" className="text-white no-underline hover:opacity-80">Work</a>
//                 <a href="/about" className="text-white no-underline hover:opacity-80">About</a>
//                 <a href="/contact" className="text-white no-underline hover:opacity-80">Contact</a>
//               </div>

//               {/* Social Links */}
//               <div>
//                 <div className="font-bold mb-4">Follow us</div>
//                 <div className="flex gap-4">
//                   <a href="https://www.linkedin.com/company/gethypednl/" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80">LinkedIn</a>
//                   <a href="https://www.tiktok.com/@gethyped.nl" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80">TikTok</a>
//                   <a href="https://www.instagram.com/gethyped.nl/" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80">Instagram</a>
//                   <a href="https://www.youtube.com/@gethypednl" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80">YouTube</a>
//                 </div>
//               </div>

//               {/* Contact Info */}
//               <div>
//                 <div className="font-bold mb-4">Contact</div>
//                 <a href="mailto:info@gethyped.nl" className="block text-white no-underline mb-2 hover:opacity-80">info@gethyped.nl</a>
//                 <a href="tel:+31615337496" className="block text-white no-underline mb-4 hover:opacity-80">+31 6 1533 7496</a>
//                 <div className="font-bold mb-2">Adres</div>
//                 <a href="#" className="text-white no-underline hover:opacity-80">
//                   Beltrumsestraat 6, <br/>7141 AL Groenlo
//                 </a>
//               </div>
//             </div>

//             {/* Copyright */}
//             <div className="mt-12 text-center text-sm opacity-70">
//               <div>© {currentYear} Get Hyped</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from 'react';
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

  return (
    <footer className="bg-[#F2EDE4] pt-32 pb-10 font-sans">
      <div className="max-w-[1400px] mx-auto px-8">
        
        {/* Call to Action Section */}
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

        {/* Bottom Section with Slanted Background */}
        <div className="relative bg-[#E8E2D6] rounded-tl-[20px] rounded-tr-[20px] p-6 md:p-10 flex flex-col md:flex-row justify-between items-end md:items-start">
          
          {/* Large Slanted Logo Text */}
          <div className="absolute -bottom-0 left-2">
            <img src={logo} alt="Get Hyped Logo" width={300} height={100} className="transform " />
          </div>

          {/* Navigation Pill Links */}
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
      

            {/* Social Links */}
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
            
            {/* Copyright and Credits */}
            <div className="flex gap-8 text-xs text-[#161616]/60 mt-4 justify-end">
                <span>© {currentYear} Get Hyped</span>
                <span className='hover:text-[#FA5424]'> © Design by Dylan</span>
            </div>
          </div>

          {/* Contact Details */}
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

          {/* Circular Badge (The 'GH' stamp) */}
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