'use client';

import React from 'react';

interface F1CarSVGProps {
  onPartClick: (partId: string) => void;
  onPartHover: (partId: string | null) => void;
  hoveredPart: string | null;
  selectedPart?: string | null;
}

export const F1CarSVG: React.FC<F1CarSVGProps> = ({
  onPartClick,
  onPartHover,
  hoveredPart,
  selectedPart,
}) => {
  const getPartStyles = (partId: string) => {
    const isHovered = hoveredPart === partId;
    const isSelected = selectedPart === partId;
    
    return {
      fill: isSelected ? '#dc2626' : isHovered ? '#ef4444' : '#374151',
      stroke: isSelected || isHovered ? '#fbbf24' : '#6b7280',
      strokeWidth: isSelected || isHovered ? '2' : '1',
      cursor: 'pointer',
      transition: 'all 0.2s ease-in-out',
    };
  };

  return (
    <svg
      viewBox="0 0 1400 400"
      className="w-full h-auto max-w-6xl mx-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ferrariRed" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#dc143c" />
          <stop offset="50%" stopColor="#ff0000" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id="carbonFiber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="50%" stopColor="#2d2d2d" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>

      {/* Nose Cone */}
      <g
        id="part-nose-cone"
        onClick={() => onPartClick('nose-cone')}
        onMouseEnter={() => onPartHover('nose-cone')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('nose-cone')}
      >
        <path d="M 20 200 L 280 190 L 285 200 L 280 210 L 20 200 Z" fill="url(#ferrariRed)" />
        <path d="M 250 185 L 285 185 L 285 215 L 250 215 Z" fill="url(#carbonFiber)" />
        <circle cx="30" cy="200" r="8" fill="#1a1a1a" />
      </g>

      {/* Front Wing */}
      <g
        id="part-front-wing"
        onClick={() => onPartClick('front-wing')}
        onMouseEnter={() => onPartHover('front-wing')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('front-wing')}
      >
        <path d="M 50 220 L 300 215 L 300 225 L 50 230 Z" fill="url(#carbonFiber)" />
        <path d="M 60 235 L 290 230 L 290 240 L 60 245 Z" fill="url(#carbonFiber)" />
        <path d="M 70 250 L 280 245 L 280 255 L 70 260 Z" fill="url(#carbonFiber)" />
        <rect x="40" y="210" width="8" height="55" fill="url(#carbonFiber)" />
        <rect x="290" y="210" width="8" height="55" fill="url(#carbonFiber)" />
      </g>

      {/* Front Wheels */}
      <g
        id="part-front-wheels"
        onClick={() => onPartClick('front-wheels')}
        onMouseEnter={() => onPartHover('front-wheels')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('front-wheels')}
      >
        <ellipse cx="240" cy="200" rx="35" ry="45" fill="#1a1a1a" />
        <ellipse cx="240" cy="200" rx="25" ry="35" fill="#4a4a4a" />
        <circle cx="240" cy="200" r="15" fill="#fbbf24" />
        <text x="235" y="205" fontSize="8" fill="#000">PIRELLI</text>
      </g>

      {/* Front Suspension */}
      <g
        id="part-front-suspension"
        onClick={() => onPartClick('front-suspension')}
        onMouseEnter={() => onPartHover('front-suspension')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('front-suspension')}
      >
        <line x1="285" y1="185" x2="240" y2="170" strokeWidth="3" stroke="url(#carbonFiber)" />
        <line x1="285" y1="215" x2="240" y2="230" strokeWidth="3" stroke="url(#carbonFiber)" />
        <circle cx="285" cy="185" r="3" fill="#4a4a4a" />
        <circle cx="285" cy="215" r="3" fill="#4a4a4a" />
      </g>

      {/* Monocoque/Chassis */}
      <g
        id="part-chassis"
        onClick={() => onPartClick('chassis')}
        onMouseEnter={() => onPartHover('chassis')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('chassis')}
      >
        <path d="M 285 170 L 580 160 L 600 170 L 600 230 L 580 240 L 285 230 Z" fill="url(#ferrariRed)" />
        <path d="M 285 175 L 580 165 L 595 175 L 595 225 L 580 235 L 285 225 Z" fill="url(#carbonFiber)" />
      </g>

      {/* Cockpit */}
      <g
        id="part-cockpit"
        onClick={() => onPartClick('cockpit')}
        onMouseEnter={() => onPartHover('cockpit')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('cockpit')}
      >
        <path d="M 400 130 L 550 125 L 580 140 L 580 160 L 400 170 Z" fill="url(#carbonFiber)" />
        <circle cx="500" cy="145" r="12" fill="#1a1a1a" />
      </g>

      {/* Halo */}
      <g
        id="part-halo"
        onClick={() => onPartClick('halo')}
        onMouseEnter={() => onPartHover('halo')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('halo')}
      >
        <path d="M 420 125 Q 500 100 580 125" strokeWidth="8" stroke="#4a4a4a" fill="none" />
        <path d="M 500 130 L 500 145" strokeWidth="6" stroke="#4a4a4a" />
      </g>

      {/* Side Pods */}
      <g
        id="part-sidepods"
        onClick={() => onPartClick('sidepods')}
        onMouseEnter={() => onPartHover('sidepods')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('sidepods')}
      >
        <path d="M 350 115 L 480 110 L 500 125 L 480 155 L 350 160 Z" fill="url(#ferrariRed)" />
        <path d="M 350 245 L 480 240 L 500 275 L 480 285 L 350 290 Z" fill="url(#ferrariRed)" />
        <rect x="360" y="120" width="100" height="30" rx="5" fill="#1a1a1a" />
        <rect x="360" y="250" width="100" height="30" rx="5" fill="#1a1a1a" />
      </g>

      {/* Engine */}
      <g
        id="part-engine"
        onClick={() => onPartClick('engine')}
        onMouseEnter={() => onPartHover('engine')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('engine')}
      >
        <path d="M 600 160 L 900 155 L 920 165 L 920 235 L 900 245 L 600 240 Z" fill="url(#ferrariRed)" />
        <rect x="620" y="170" width="280" height="60" rx="8" fill="url(#carbonFiber)" />
        <rect x="650" y="180" width="220" height="40" rx="5" fill="#4a4a4a" />
      </g>

      {/* Rear Wing */}
      <g
        id="part-rear-wing"
        onClick={() => onPartClick('rear-wing')}
        onMouseEnter={() => onPartHover('rear-wing')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('rear-wing')}
      >
        <rect x="1200" y="80" width="160" height="12" rx="6" fill="url(#carbonFiber)" />
        <rect x="1190" y="100" width="180" height="15" rx="7" fill="url(#carbonFiber)" />
        <rect x="1180" y="125" width="200" height="18" rx="9" fill="url(#carbonFiber)" />
        <rect x="1270" y="50" width="8" height="100" fill="url(#carbonFiber)" />
        <rect x="1290" y="50" width="8" height="100" fill="url(#carbonFiber)" />
      </g>

      {/* DRS */}
      <g
        id="part-drs"
        onClick={() => onPartClick('drs')}
        onMouseEnter={() => onPartHover('drs')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('drs')}
      >
        <rect x="1210" y="65" width="140" height="8" rx="4" fill="#fbbf24" />
        <text x="1270" y="72" fontSize="6" fill="#000">DRS</text>
      </g>

      {/* Rear Wheels */}
      <g
        id="part-rear-wheels"
        onClick={() => onPartClick('rear-wheels')}
        onMouseEnter={() => onPartHover('rear-wheels')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('rear-wheels')}
      >
        <ellipse cx="1100" cy="200" rx="40" ry="50" fill="#1a1a1a" />
        <ellipse cx="1100" cy="200" rx="30" ry="40" fill="#4a4a4a" />
        <circle cx="1100" cy="200" r="18" fill="#fbbf24" />
        <text x="1090" y="205" fontSize="8" fill="#000">PIRELLI</text>
      </g>

      {/* Rear Suspension */}
      <g
        id="part-rear-suspension"
        onClick={() => onPartClick('rear-suspension')}
        onMouseEnter={() => onPartHover('rear-suspension')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('rear-suspension')}
      >
        <line x1="920" y1="165" x2="1060" y2="155" strokeWidth="3" stroke="url(#carbonFiber)" />
        <line x1="920" y1="235" x2="1060" y2="245" strokeWidth="3" stroke="url(#carbonFiber)" />
        <circle cx="920" cy="165" r="3" fill="#4a4a4a" />
        <circle cx="920" cy="235" r="3" fill="#4a4a4a" />
      </g>

      {/* Brakes */}
      <g
        id="part-brakes"
        onClick={() => onPartClick('brakes')}
        onMouseEnter={() => onPartHover('brakes')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('brakes')}
      >
        <circle cx="240" cy="200" r="18" fill="#dc2626" />
        <circle cx="1100" cy="200" r="22" fill="#dc2626" />
        <rect x="232" y="192" width="16" height="16" fill="#fbbf24" />
        <rect x="1092" y="192" width="16" height="16" fill="#fbbf24" />
      </g>

      {/* Floor/Diffuser */}
      <g
        id="part-floor"
        onClick={() => onPartClick('floor')}
        onMouseEnter={() => onPartHover('floor')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('floor')}
      >
        <path d="M 285 240 L 920 245 L 950 255 L 920 265 L 285 260 Z" fill="url(#carbonFiber)" />
        <path d="M 920 255 L 1050 250 L 1080 260 L 1050 270 L 920 265 Z" fill="url(#carbonFiber)" />
        <rect x="930" y="250" width="4" height="20" fill="#4a4a4a" />
        <rect x="940" y="250" width="4" height="20" fill="#4a4a4a" />
        <rect x="950" y="250" width="4" height="20" fill="#4a4a4a" />
      </g>

      {/* Bargeboard */}
      <g
        id="part-bargeboard"
        onClick={() => onPartClick('bargeboard')}
        onMouseEnter={() => onPartHover('bargeboard')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('bargeboard')}
      >
        <path d="M 320 170 L 350 160 L 370 180 L 340 190 Z" fill="url(#carbonFiber)" />
        <path d="M 320 230 L 350 240 L 370 220 L 340 210 Z" fill="url(#carbonFiber)" />
      </g>

      {/* Air Intake */}
      <g
        id="part-air-intake"
        onClick={() => onPartClick('air-intake')}
        onMouseEnter={() => onPartHover('air-intake')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('air-intake')}
      >
        <rect x="580" y="140" width="20" height="20" rx="10" fill="#1a1a1a" />
        <circle cx="590" cy="150" r="6" fill="#4a4a4a" />
      </g>

      {/* Exhaust */}
      <g
        id="part-exhaust"
        onClick={() => onPartClick('exhaust')}
        onMouseEnter={() => onPartHover('exhaust')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('exhaust')}
      >
        <circle cx="900" cy="200" r="8" fill="#4a4a4a" />
        <circle cx="900" cy="200" r="5" fill="#1a1a1a" />
      </g>

      {/* Mirrors */}
      <g
        id="part-mirrors"
        onClick={() => onPartClick('mirrors')}
        onMouseEnter={() => onPartHover('mirrors')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('mirrors')}
      >
        <rect x="380" y="140" width="15" height="8" rx="4" fill="url(#carbonFiber)" />
        <rect x="380" y="252" width="15" height="8" rx="4" fill="url(#carbonFiber)" />
        <line x1="395" y1="144" x2="405" y2="138" strokeWidth="2" stroke="#4a4a4a" />
        <line x1="395" y1="256" x2="405" y2="262" strokeWidth="2" stroke="#4a4a4a" />
      </g>

      {/* Steering Wheel */}
      <g
        id="part-steering-wheel"
        onClick={() => onPartClick('steering-wheel')}
        onMouseEnter={() => onPartHover('steering-wheel')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('steering-wheel')}
      >
        <rect x="485" y="140" width="30" height="20" rx="10" fill="url(#carbonFiber)" />
        <rect x="490" y="145" width="20" height="10" rx="2" fill="#1a1a1a" />
        <circle cx="495" cy="150" r="1" fill="#fbbf24" />
        <circle cx="505" cy="150" r="1" fill="#dc2626" />
      </g>

      {/* Electronics/ECU */}
      <g
        id="part-electronics"
        onClick={() => onPartClick('electronics')}
        onMouseEnter={() => onPartHover('electronics')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('electronics')}
      >
        <rect x="520" y="175" width="60" height="25" rx="5" fill="#1a1a1a" />
        <rect x="525" y="180" width="50" height="3" rx="1" fill="#00ff00" />
        <rect x="525" y="185" width="50" height="3" rx="1" fill="#ff0000" />
        <rect x="525" y="190" width="50" height="3" rx="1" fill="#0000ff" />
      </g>

      {/* Fuel System */}
      <g
        id="part-fuel-system"
        onClick={() => onPartClick('fuel-system')}
        onMouseEnter={() => onPartHover('fuel-system')}
        onMouseLeave={() => onPartHover(null)}
        style={getPartStyles('fuel-system')}
      >
        <rect x="650" y="175" width="80" height="50" rx="8" fill="url(#carbonFiber)" />
        <circle cx="690" cy="200" r="15" fill="#fbbf24" />
        <text x="685" y="205" fontSize="6" fill="#000">FUEL</text>
      </g>
    </svg>
  );
};