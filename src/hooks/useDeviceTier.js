import { useEffect, useState } from 'react';

// Detects device capabilities to tune Three.js rendering
export function useDeviceTier() {
  const [tier, setTier] = useState('high');

  useEffect(() => {
    const mem = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (mem <= 2 || cores <= 2) setTier('low');
    else if (isMobile) setTier('mid');
    else setTier('high');
  }, []);

  return tier;
}