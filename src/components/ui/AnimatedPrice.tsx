import React, { useEffect, useState } from 'react';
import { useSpring, useReducedMotion } from 'framer-motion';

interface AnimatedPriceProps {
  value: number;
  className?: string;
}

export const AnimatedPrice: React.FC<AnimatedPriceProps> = ({
  value,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 180, damping: 24, mass: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!prefersReduced) {
      spring.set(value);
    }
  }, [value, spring, prefersReduced]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(latest);
    });
    return unsubscribe;
  }, [spring]);

  const shown = prefersReduced ? value : display;

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      ${shown.toFixed(2)}
    </span>
  );
};
