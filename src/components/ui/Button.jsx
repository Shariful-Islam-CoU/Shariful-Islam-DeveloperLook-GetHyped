import React from 'react';

const Button = ({ 
  text,
  textColor = '#ffffff',
  icon,
  iconText,
  background = '#000000',
  iconBackground = '#ffffff',
  borderColor,
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  type = 'button'
}) => {
  
  return (
    <div className="hidden lg:block z-10 mt-4">
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`group relative flex flex-row pl-2 pt-1 pb-1 pr-2 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105 ${borderColor ? 'border-[1px]' : ''}`}
        style={{
          backgroundColor: background,
          borderColor: borderColor || 'transparent',
        }}
      >
        <span 
          className="font-semibold text-sm m-1 mr-2 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1"
          style={{ color: textColor }}
        >
          {text}
        </span>
        <div 
          className="pr-1.5 pl-1.5 items-center flex rounded-lg transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1"
          style={{ backgroundColor: iconBackground }}
        >
          {icon ? 
          (
              <img className="m-.5 transition-all duration-300 group-hover:scale-110" src={icon} height={20} width={20} alt="" />
          )  
          :

          (
            <p style={{ color: textColor }}>{iconText || icon}</p>
          )
        }
          
        </div>
      </button>
    </div>
  );
};

export default Button;