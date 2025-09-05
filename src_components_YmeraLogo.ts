```typescript
import React, { useState } from 'react';

interface YmeraLogoProps {
  variant?: 'light' | 'dark' | 'color' | 'minimal';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const YmeraLogo: React.FC<YmeraLogoProps> = ({ variant = 'color', size = 'medium', className = '' }) => {
  const [isHovering, setIsHovering] = useState(false);

  const getLogoPath = () => {
    switch (variant) {
      case 'light':
        return '/assets/logo-light.png';
      case 'dark':
        return '/assets/logo-dark.png';
      case 'minimal':
        return '/assets/logo-minimal.png';
      default:
        return '/assets/logo-color.png';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-8 h-8';
      case 'large':
        return 'w-32 h-32';
      default:
        return 'w-16 h-16';
    }
  };

  return (
    <div 
      className={`inline-block ${className}`} 
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <img 
        src={getLogoPath()} 
        alt="YMERA Logo" 
        className={`${getSizeClasses()} transition-all duration-300 ${isHovering ? 'scale-110 rotate-3' : ''}`} 
      />
    </div>
  );
};

export default YmeraLogo;
```