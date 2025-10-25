import { useEffect, useState } from 'react';
import { Pointer, Palette, Settings as SettingsIcon } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Pointer className="text-blue-500" size={48} />
            <h1 className="text-6xl font-bold text-white">Glance</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Professional screen pointer and canvas tool for presentations, workshops, and screen sharing
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500 transition-all">
            <div className="bg-blue-600 rounded-xl p-3 w-fit mb-4">
              <Pointer className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">19 Pointer Types</h3>
            <p className="text-gray-400">
              Choose from spotlight, lasers, magnifier, blur effects, and more to highlight what matters
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500 transition-all">
            <div className="bg-green-600 rounded-xl p-3 w-fit mb-4">
              <Palette className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Drawing Tools</h3>
            <p className="text-gray-400">
              Annotate your screen with pen, shapes, and highlighting tools for better communication
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500 transition-all">
            <div className="bg-purple-600 rounded-xl p-3 w-fit mb-4">
              <SettingsIcon className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Customizable</h3>
            <p className="text-gray-400">
              Adjust size, opacity, colors, and keyboard shortcuts to match your workflow
            </p>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Start Guide</h2>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Activate Pointer</h4>
                <p className="text-gray-400">
                  Press <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">Ctrl</kbd> + <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">Shift</kbd> simultaneously or configure a long-press in settings
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Adjust Size & Opacity</h4>
                <p className="text-gray-400">
                  Scroll vertically to change size. Hold <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">Shift</kbd> + scroll horizontally to change opacity
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Switch Pointers</h4>
                <p className="text-gray-400">
                  Use <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">←</kbd> and <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">→</kbd> arrow keys to cycle through pointer types
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Draw Annotations</h4>
                <p className="text-gray-400">
                  Enable drawing in settings, then click and drag to draw paths. Press <kbd className="px-2 py-1 bg-gray-700 rounded text-sm">Delete</kbd> to remove the last path
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setShowSettings(true)}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <SettingsIcon size={20} />
            Open Settings
          </button>

          <button
            onClick={() => setShowCanvas(true)}
            className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <Palette size={20} />
            Launch Canvas
          </button>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Press <kbd className="px-2 py-1 bg-gray-700 rounded">Ctrl</kbd> + <kbd className="px-2 py-1 bg-gray-700 rounded">Shift</kbd> to activate the pointer overlay</p>
        </div>
      </div>

      <PointerOverlay
        isActive={isActive && !showCanvas}
        pointerType={preferences.active_pointer_type}
        size={preferences.pointer_size}
        opacity={preferences.pointer_opacity}
        drawingEnabled={preferences.drawing_enabled}
      />

      <Canvas
        isActive={showCanvas}
        onClose={() => setShowCanvas(false)}
        backgroundColor={preferences.canvas_background_color}
        drawingColor={preferences.canvas_drawing_color}
        toolbarPosition={preferences.toolbar_position}
      />

      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        preferences={preferences}
        onPreferencesChange={updatePreferences}
        availablePointers={ALL_POINTERS}
      />
    </div>
  );
}

export default App;
