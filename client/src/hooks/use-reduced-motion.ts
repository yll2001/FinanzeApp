import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** A ka kërkuar përdoruesi më pak lëvizje te cilësimet e telefonit. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => listener.remove();
  }, []);
  return reduced;
}
