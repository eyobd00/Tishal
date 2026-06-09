import React from 'react';

interface TibebPatternProps {
  className?: string;
  height?: number;
  patternColor?: 'gold' | 'green' | 'brown' | 'multi';
}

export const TibebPattern: React.FC<TibebPatternProps> = ({
  className = '',
  height = 20,
  patternColor = 'multi'
}) => {
  // Traditional Ethiopian "Tibeb" border patterns are highly geometric with interlocking diamonds.
  // We'll create a repeating SVG pattern that looks identical to the beautiful traditional woven borders.
  
  const getColors = () => {
    switch (patternColor) {
      case 'gold':
        return { primary: '#D4A017', secondary: '#F5E6C8', accent: '#6B4423' };
      case 'green':
        return { primary: '#6E8B3D', secondary: '#FAF5EA', accent: '#D4A017' };
      case 'brown':
        return { primary: '#6B4423', secondary: '#F5E6C8', accent: '#D4A017' };
      case 'multi':
      default:
        // Traditional green, yellow, red & black/brown accents
        return { primary: '#D4A017', secondary: '#6E8B3D', accent: '#A82E2E', background: '#6B4423' };
    }
  };

  const colors = getColors();

  return (
    <div 
      className={`w-full overflow-hidden select-none ${className}`} 
      style={{ height: `${height}px` }}
      id="tibeb-pattern-container"
    >
      <svg 
        id="tibeb-pattern-svg"
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
        className="block"
      >
        <defs>
          <pattern 
            id="tibeb-diamond-repeating" 
            width="60" 
            height={height} 
            patternUnits="userSpaceOnUse"
          >
            {/* Background */}
            <rect width="60" height={height} fill="#2A1B10" />
            
            {/* Central Diamond */}
            <polygon 
              points={`30,2 58,${height/2} 30,${height-2} 2,${height/2}`} 
              fill={colors.primary} 
            />
            
            {/* Inner Core Diamond */}
            <polygon 
              points={`30,6 48,${height/2} 30,${height-6} 12,${height/2}`} 
              fill={colors.secondary} 
            />

            {/* Innermost Core Dot/Diamond */}
            <polygon 
              points={`30,10 38,${height/2} 30,${height-10} 22,${height/2}`} 
              fill={colors.accent || '#A82E2E'} 
            />

            {/* Corner Diamonds (forming secondary diamond when tiled) */}
            <polygon points={`0,2 10,${height/2} 0,${height-2}`} fill={colors.secondary} />
            <polygon points={`60,2 50,${height/2} 60,${height-2}`} fill={colors.secondary} fillOpacity="0.8" />

            <polygon points={`0,5 6,${height/2} 0,${height-5}`} fill={colors.accent || '#A82E2E'} />
            <polygon points={`60,5 54,${height/2} 60,${height-5}`} fill={colors.accent || '#A82E2E'} />

            {/* Overlay Geometric Grid Lines */}
            <line x1="0" y1="0" x2="60" y2="0" stroke="#D4A017" strokeWidth="1.5" />
            <line x1="0" y1={height} x2="60" y2={height} stroke="#6E8B3D" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tibeb-diamond-repeating)" />
      </svg>
    </div>
  );
};
