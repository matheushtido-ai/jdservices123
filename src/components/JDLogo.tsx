import React from 'react';

interface JDLogoProps {
  className?: string;
  height?: number | string;
}

export default function JDLogo({ className = '', height = '100%' }: JDLogoProps) {
  return (
    <svg 
      viewBox="0 0 500 400" 
      height={height} 
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Navy background gradient */}
        <linearGradient id="navyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06185F" />
          <stop offset="100%" stopColor="#0B2F99" />
        </linearGradient>

        {/* Cyan text shading */}
        <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B4F5" />
          <stop offset="100%" stopColor="#007ECC" />
        </linearGradient>

        {/* Lime shine gradient */}
        <linearGradient id="limeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8CC63F" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#8CC63F" stopOpacity="1" />
          <stop offset="100%" stopColor="#8CC63F" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Main oval background rotated slightly for dynamic shield feel */}
      <g transform="rotate(-4, 250, 200)">
        {/* Outer subtle shadow/glow ring */}
        <ellipse cx="250" cy="200" rx="242" ry="176" fill="none" stroke="#009CEB" strokeWidth="2" opacity="0.3" />
        
        {/* Main capsule background */}
        <ellipse cx="250" cy="200" rx="238" ry="172" fill="url(#navyGradient)" />

        {/* Bottom outer blue/white sweep swooshes */}
        <path d="M 60 260 Q 250 380 440 260" fill="none" stroke="#009CEB" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
        <path d="M 90 285 Q 250 395 410 285" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />

        {/* Top outer white speed sweep swoosh */}
        <path d="M 440 140 Q 250 15 60 140" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />

        {/* Top lime green glowing crescent highlight arched */}
        <path d="M 110 85 Q 250 35 390 85" fill="none" stroke="url(#limeGradient)" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Central Letters J D styled in bold italic format */}
      <g transform="skewX(-10) translate(15, 0)">
        {/* White bold 'J' letter */}
        <text 
          x="100" 
          y="215" 
          fill="white" 
          fontSize="152" 
          fontWeight="900" 
          fontFamily="'Montserrat', sans-serif"
          className="select-none tracking-tighter"
        >
          J
        </text>

        {/* Cyan/Electric Blue bold 'D' letter overlapping J */}
        <text 
          x="192" 
          y="215" 
          fill="url(#cyanGradient)" 
          fontSize="152" 
          fontWeight="900" 
          fontFamily="'Montserrat', sans-serif"
          className="select-none tracking-tighter"
        >
          D
        </text>

        {/* 4-pointed white sparkle star placed elegantly over letter 'D' curves */}
        <path 
          d="M 288 128 Q 303 128 303 113 Q 303 128 318 128 Q 303 128 303 143 Q 303 128 288 128 Z" 
          fill="white" 
          className="animate-pulse duration-1000"
        />
        {/* Inner core sparkle glow */}
        <circle cx="303" cy="128" r="3" fill="white" />
      </g>

      {/* "SERVICES" banner descriptor in bold italic white */}
      <text 
        x="250" 
        y="278" 
        textAnchor="middle" 
        fill="white" 
        fontSize="54" 
        fontWeight="800" 
        fontStyle="italic"
        fontFamily="'Montserrat', sans-serif" 
        letterSpacing="1"
        className="select-none tracking-tight"
      >
        SERVICES
      </text>

      {/* "CLEANING" custom green contrast offset */}
      <text 
        x="250" 
        y="323" 
        textAnchor="middle" 
        fill="#8CC63F" 
        fontSize="30" 
        fontWeight="800" 
        fontStyle="italic"
        fontFamily="'Montserrat', sans-serif" 
        letterSpacing="8"
        className="select-none tracking-widest block"
      >
        CLEANING
      </text>
    </svg>
  );
}
