// src/components/YmeraLogo.tsx
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';

const logoVariants = {
  cursiveGold: '/assets/ymera-cursive-gold.png',
  cursiveGlow: '/assets/ymera-cursive-glow.png',
  colorfulCursive: '/assets/ymera-colorful.png',
  infinityGold: '/assets/ymera-infinity-gold.png',
  stripedInfinity: '/assets/ymera-striped-infinity.png',
};

interface YmeraLogoProps {
  variant: keyof typeof logoVariants;
  size: 'small' | 'medium' | 'large';
  animated?: boolean;
  onClick?: () => void;
}

const YmeraLogo: React.FC<YmeraLogoProps> = ({ variant, size, animated = true, onClick }) => {
  const { isHighPerformance } = usePerformance();
  const sizeMap = {
    small: { width: 100, height: 50 },
    medium: { width: 200, height: 100 },
    large: { width: 400, height: 200 },
  };

  const { width, height } = sizeMap[size];
  const shouldAnimate = animated && isHighPerformance;

  return (
    <motion.img
      src={logoVariants[variant]}
      alt="Ymera Logo"
      width={width}
      height={height}
      className="ymera-logo"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={shouldAnimate ? { rotate: [0, 360], transition: { duration: 20, repeat: Infinity, ease: 'linear' } } : {}}
    />
  );
};

export default YmeraLogo;