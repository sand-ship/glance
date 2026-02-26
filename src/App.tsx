import { useEffect, useState } from 'react';
import { PointerOverlay } from './components/PointerOverlay';
import { Canvas } from './components/Canvas';
import { SettingsPanel } from './components/SettingsPanel';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useScrollControls } from './hooks/useScrollControls';
import { PointerType, UserPreferences } from './types/pointer';

const DEFAULT_PREFERENCES: UserPreferences = {
  id: '',
  active_pointer_type: 'spotlight',
  pointer_size: 150,
  pointer_opacity: 100,
  size_locked: false,
  opacity_locked: false,
  toggle_method: 'simultaneous',
  modifier_keys: {
    primary: 'Control',
    secondary: 'Shift',
  },
  drawing_enabled: false,
  toolbar_position: 'bottom',
  canvas_background_color: 'transparent',
  canvas_drawing_color: '#ff0000',
};

const ALL_POINTERS: PointerType[] = [
  'spotlight',
  'spotlight_row',
  'spotlight_column',
  'green_laser',
  'red_laser',
  'pointer_rod',
  'hand_pointer',
  'loupe',
  'blur_spot',
  'blur_row',
  'blur_column',
  'cross',
  'highlight_row',
  'highlight_column',
  'focus_line',
  'cat',
  'mitsudomoe',
  'gun_sight',
  'barrier',
];

function App() {
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [showCanvas, setShowCanvas] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('screenpointer_preferences');
    if (saved) {
      try {
        setPreferences(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved preferences', e);
      }
    }

    if (window.electron) {
      window.electron.onOpenSettings(() => {
        setShowSettings(true);
      });

      window.electron.onOpenCanvas(() => {
        setShowCanvas(true);
      });

      window.electron.onToggleOverlay((active) => {
        setIsActive(active);
        if (!active) {
          document.body.style.cursor = 'default';
        } else {
          document.body.style.cursor = 'none';
        }
      });
    }
  }, []);

  const updatePreferences = (updates: Partial<UserPreferences>) => {
    const newPreferences = { ...preferences, ...updates };
    setPreferences(newPreferences);
    localStorage.setItem('screenpointer_preferences', JSON.stringify(newPreferences));
  };

  const handleNextPointer = () => {
    const currentIndex = ALL_POINTERS.indexOf(preferences.active_pointer_type);
    const nextIndex = (currentIndex + 1) % ALL_POINTERS.length;
    updatePreferences({ active_pointer_type: ALL_POINTERS[nextIndex] });
  };

  const handlePrevPointer = () => {
    const currentIndex = ALL_POINTERS.indexOf(preferences.active_pointer_type);
    const prevIndex = (currentIndex - 1 + ALL_POINTERS.length) % ALL_POINTERS.length;
    updatePreferences({ active_pointer_type: ALL_POINTERS[prevIndex] });
  };

  const { isActive, setIsActive } = useKeyboardShortcuts({
    toggleMethod: preferences.toggle_method,
    modifierKeys: preferences.modifier_keys,
    onToggle: (active) => {
      setIsActive(active);
      if (!active) {
        document.body.style.cursor = 'default';
      } else {
        document.body.style.cursor = 'none';
      }
    },
    onNextPointer: handleNextPointer,
    onPrevPointer: handlePrevPointer,
  });

  useScrollControls({
    isActive,
    sizeLocked: preferences.size_locked,
    opacityLocked: preferences.opacity_locked,
    onSizeChange: (size) => updatePreferences({ pointer_size: size }),
    onOpacityChange: (opacity) => updatePreferences({ pointer_opacity: opacity }),
    currentSize: preferences.pointer_size,
    currentOpacity: preferences.pointer_opacity,
  });

  const handleCloseSettings = () => {
    setShowSettings(false);
    if (window.electron) {
      window.electron.setClickThrough(true);
    }
  };

  const handleCloseCanvas = () => {
    setShowCanvas(false);
    if (window.electron) {
      window.electron.setClickThrough(true);
    }
  };

  return (
    <>
      <PointerOverlay
        isActive={isActive && !showCanvas}
        pointerType={preferences.active_pointer_type}
        size={preferences.pointer_size}
        opacity={preferences.pointer_opacity}
        drawingEnabled={preferences.drawing_enabled}
      />

      <Canvas
        isActive={showCanvas}
        onClose={handleCloseCanvas}
        backgroundColor={preferences.canvas_background_color}
        drawingColor={preferences.canvas_drawing_color}
        toolbarPosition={preferences.toolbar_position}
      />

      <SettingsPanel
        isOpen={showSettings}
        onClose={handleCloseSettings}
        preferences={preferences}
        onPreferencesChange={updatePreferences}
        availablePointers={ALL_POINTERS}
      />
    </>
  );
}

export default App;
