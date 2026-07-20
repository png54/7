import React from 'react';

interface LogoProps {
  className?: string;
  isDarkBackground?: boolean;
}

export default function Logo({ className = "w-8 h-8", isDarkBackground = true }: LogoProps) {
  // We use SVG mask or transparent paths so that the background cutout color matches perfectly.
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-transform duration-300 group-hover:scale-105`}
    >
      {/* Definitions for masks */}
      <defs>
        <mask id="stethoscope-cutout">
          {/* White means keep, black means cut out */}
          <rect x="0" y="0" width="100" height="100" fill="white" />
          
          {/* Main stethoscope channel cutout */}
          <path
            d="M 68 50
               C 68 44, 62 42, 58 42
               L 48 42
               C 42 42, 38 46, 38 50
               C 38 54, 42 58, 48 58
               L 58 58
               C 62 58, 68 56, 68 50 Z"
            fill="black"
          />
          
          {/* Upper ear tube channel cutout */}
          <path
            d="M 88 38
               C 74 38, 68 42, 64 46
               C 58 52, 54 52, 48 52
               C 44 52, 42 50, 42 48
               C 42 44, 48 40, 54 40
               C 64 40, 72 32, 88 32
               Z"
            fill="black"
          />

          {/* Lower ear tube channel cutout */}
          <path
            d="M 88 62
               C 74 62, 68 58, 64 54
               C 58 48, 54 48, 48 48
               C 44 48, 42 50, 42 52
               C 42 56, 48 60, 54 60
               C 64 60, 72 68, 88 68
               Z"
            fill="black"
          />

          {/* Outer right side entry cut */}
          <rect x="68" y="38" width="32" height="24" rx="4" fill="black" />
        </mask>
      </defs>

      {/* Main outer cyan rounded container */}
      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx="24"
        fill="#00E5FF"
      />

      {/* Inside the cutout, we draw the stethoscope structure in dark blue */}
      {/* Top and Bottom earpieces/tubes and chestpiece in negative space */}
      {/* Central horizontal branch (the stethoscope chestpiece/stem) */}
      {/* We can construct this beautifully using overlay layers matching the logo */}
      
      {/* Chestpiece head (circular diaphragm) */}
      <circle
        cx="48"
        cy="50"
        r="11"
        fill={isDarkBackground ? "#060B26" : "#FDFCFB"}
        className="fill-[#060B26] dark:fill-[#0A111F]"
      />
      
      {/* Inner ring of chestpiece */}
      <circle
        cx="48"
        cy="50"
        r="7"
        stroke="#00E5FF"
        strokeWidth="3.5"
        fill="none"
      />

      {/* Connection tube going to the right */}
      <path
        d="M 59 47
           L 74 47
           C 76 47, 78 48, 78 50
           C 78 52, 76 53, 74 53
           L 59 53
           Z"
        fill="#00E5FF"
      />

      {/* Ear earpieces curving from top/bottom right and meeting background */}
      {/* Upper ear tube */}
      <path
        d="M 72 50
           C 72 40, 78 34, 88 34
           L 88 42
           C 82 42, 79 46, 79 50
           Z"
        fill={isDarkBackground ? "#060B26" : "#FDFCFB"}
        className="fill-[#060B26] dark:fill-[#0A111F]"
      />

      {/* Lower ear tube */}
      <path
        d="M 72 50
           C 72 60, 78 66, 88 66
           L 88 58
           C 82 58, 79 54, 79 50
           Z"
        fill={isDarkBackground ? "#060B26" : "#FDFCFB"}
        className="fill-[#060B26] dark:fill-[#0A111F]"
      />

      {/* Center gap cutout between the stem and the eartubes */}
      <rect
        x="60"
        y="34"
        width="28"
        height="8"
        fill={isDarkBackground ? "#060B26" : "#FDFCFB"}
        className="fill-[#060B26] dark:fill-[#0A111F]"
      />
      <rect
        x="60"
        y="58"
        width="28"
        height="8"
        fill={isDarkBackground ? "#060B26" : "#FDFCFB"}
        className="fill-[#060B26] dark:fill-[#0A111F]"
      />
    </svg>
  );
}
