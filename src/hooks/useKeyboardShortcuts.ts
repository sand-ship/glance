import { useEffect, useRef, useState } from 'react';

interface KeyboardShortcutOptions {
  toggleMethod: 'simultaneous' | 'long_press';
  modifierKeys: {
    primary: string;
    secondary: string;
  };
  onToggle: (active: boolean) => void;
  onNextPointer?: () => void;
  onPrevPointer?: () => void;
}

export function useKeyboardShortcuts({
  toggleMethod,
  modifierKeys,
  onToggle,
  onNextPointer,
  onPrevPointer,
}: KeyboardShortcutOptions) {
  const [isActive, setIsActive] = useState(false);
  const pressedKeys = useRef(new Set<string>());
  const longPressTimer = useRef<number>();
  const longPressKey = useRef<string>();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      pressedKeys.current.add(e.key);

      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        onPrevPointer?.();
        e.preventDefault();
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        onNextPointer?.();
        e.preventDefault();
        return;
      }

      if (toggleMethod === 'simultaneous') {
        if (e.key === modifierKeys.primary || e.key === modifierKeys.secondary) {
          const hasPrimary = pressedKeys.current.has(modifierKeys.primary);
          const hasSecondary = pressedKeys.current.has(modifierKeys.secondary);

          if (hasPrimary && hasSecondary && modifierKeys.primary !== modifierKeys.secondary) {
            setIsActive((prev) => {
              const newState = !prev;
              onToggle(newState);
              return newState;
            });
            pressedKeys.current.clear();
          }
        }
      } else if (toggleMethod === 'long_press') {
        if (
          (e.key === modifierKeys.primary || e.key === modifierKeys.secondary) &&
          !longPressTimer.current
        ) {
          longPressKey.current = e.key;
          longPressTimer.current = window.setTimeout(() => {
            setIsActive((prev) => {
              const newState = !prev;
              onToggle(newState);
              return newState;
            });
            longPressTimer.current = undefined;
          }, 500);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pressedKeys.current.delete(e.key);

      if (toggleMethod === 'long_press') {
        if (e.key === longPressKey.current && longPressTimer.current) {
          clearTimeout(longPressTimer.current);
          longPressTimer.current = undefined;
          longPressKey.current = undefined;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, [toggleMethod, modifierKeys, onToggle, onNextPointer, onPrevPointer]);

  return { isActive, setIsActive };
}
