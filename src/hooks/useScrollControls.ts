import { useEffect } from 'react';

interface ScrollControlsOptions {
  isActive: boolean;
  sizeLocked: boolean;
  opacityLocked: boolean;
  onSizeChange: (size: number) => void;
  onOpacityChange: (opacity: number) => void;
  currentSize: number;
  currentOpacity: number;
}

export function useScrollControls({
  isActive,
  sizeLocked,
  opacityLocked,
  onSizeChange,
  onOpacityChange,
  currentSize,
  currentOpacity,
}: ScrollControlsOptions) {
  useEffect(() => {
    if (!isActive) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.shiftKey && !opacityLocked) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -5 : 5;
        const newOpacity = Math.max(10, Math.min(100, currentOpacity + delta));
        onOpacityChange(newOpacity);
      } else if (!sizeLocked) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -10 : 10;
        const newSize = Math.max(50, Math.min(300, currentSize + delta));
        onSizeChange(newSize);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [
    isActive,
    sizeLocked,
    opacityLocked,
    onSizeChange,
    onOpacityChange,
    currentSize,
    currentOpacity,
  ]);
}
