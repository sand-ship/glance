import { useState } from 'react';
import { X, Settings, Lock, Unlock } from 'lucide-react';
import { PointerType, UserPreferences } from '../types/pointer';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onPreferencesChange: (preferences: Partial<UserPreferences>) => void;
  availablePointers: PointerType[];
}

const POINTER_NAMES: Record<PointerType, string> = {
  spotlight: 'Spotlight',
  spotlight_row: 'Spotlight (Row)',
  spotlight_column: 'Spotlight (Column)',
  green_laser: 'Green Laser',
  red_laser: 'Red Laser',
  pointer_rod: 'Pointer Rod',
  hand_pointer: 'Hand Pointer',
  loupe: 'Loupe',
  blur_spot: 'Blur (Spot)',
  blur_row: 'Blur (Row)',
  blur_column: 'Blur (Column)',
  cross: 'Cross',
  highlight_row: 'Highlight (Row)',
  highlight_column: 'Highlight (Column)',
  focus_line: 'Focus Line',
  cat: 'Cat',
  mitsudomoe: 'Mitsudomoe',
  gun_sight: 'Gun-Sight',
  barrier: 'Barrier',
};

export function SettingsPanel({
  isOpen,
  onClose,
  preferences,
  onPreferencesChange,
  availablePointers,
}: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'pointers' | 'canvas'>('general');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[10000] flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border border-gray-700">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <Settings className="text-blue-500" size={24} />
            <h2 className="text-2xl font-bold text-white">Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('general')}
            className={`flex-1 px-6 py-3 font-medium transition-all ${
              activeTab === 'general'
                ? 'text-blue-500 border-b-2 border-blue-500 bg-gray-800/50'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/30'
            }`}
          >
            General
          </button>
          <button
            onClick={() => setActiveTab('pointers')}
            className={`flex-1 px-6 py-3 font-medium transition-all ${
              activeTab === 'pointers'
                ? 'text-blue-500 border-b-2 border-blue-500 bg-gray-800/50'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/30'
            }`}
          >
            Pointers
          </button>
          <button
            onClick={() => setActiveTab('canvas')}
            className={`flex-1 px-6 py-3 font-medium transition-all ${
              activeTab === 'canvas'
                ? 'text-blue-500 border-b-2 border-blue-500 bg-gray-800/50'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/30'
            }`}
          >
            Canvas
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">Toggle Method</label>
                <select
                  value={preferences.toggle_method}
                  onChange={(e) =>
                    onPreferencesChange({
                      toggle_method: e.target.value as 'simultaneous' | 'long_press',
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                >
                  <option value="simultaneous">Simultaneous Press (Two Different Keys)</option>
                  <option value="long_press">Long Press (Hold Key)</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Primary Modifier Key</label>
                <select
                  value={preferences.modifier_keys.primary}
                  onChange={(e) =>
                    onPreferencesChange({
                      modifier_keys: {
                        ...preferences.modifier_keys,
                        primary: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                >
                  <option value="Control">Control</option>
                  <option value="Alt">Alt/Option</option>
                  <option value="Shift">Shift</option>
                  <option value="Meta">Command/Windows</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Secondary Modifier Key</label>
                <select
                  value={preferences.modifier_keys.secondary}
                  onChange={(e) =>
                    onPreferencesChange({
                      modifier_keys: {
                        ...preferences.modifier_keys,
                        secondary: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                >
                  <option value="Control">Control</option>
                  <option value="Alt">Alt/Option</option>
                  <option value="Shift">Shift</option>
                  <option value="Meta">Command/Windows</option>
                </select>
                <p className="text-gray-400 text-sm mt-1">
                  For simultaneous press mode, choose two different keys
                </p>
              </div>

              <div>
                <label className="flex items-center gap-3 text-white">
                  <input
                    type="checkbox"
                    checked={preferences.drawing_enabled}
                    onChange={(e) =>
                      onPreferencesChange({ drawing_enabled: e.target.checked })
                    }
                    className="w-5 h-5 rounded bg-gray-800 border-gray-700 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="font-medium">Enable Drawing Action</span>
                </label>
                <p className="text-gray-400 text-sm mt-1 ml-8">
                  Allow drawing paths by clicking and dragging
                </p>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Toolbar Position</label>
                <select
                  value={preferences.toolbar_position}
                  onChange={(e) =>
                    onPreferencesChange({
                      toolbar_position: e.target.value as 'top' | 'bottom' | 'left' | 'right',
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                >
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-white font-medium">Pointer Size</label>
                  <button
                    onClick={() =>
                      onPreferencesChange({ size_locked: !preferences.size_locked })
                    }
                    className="p-1 rounded text-gray-400 hover:text-white transition-colors"
                    title={preferences.size_locked ? 'Unlock' : 'Lock'}
                  >
                    {preferences.size_locked ? <Lock size={16} /> : <Unlock size={16} />}
                  </button>
                </div>
                <input
                  type="range"
                  min="50"
                  max="300"
                  value={preferences.pointer_size}
                  onChange={(e) =>
                    onPreferencesChange({ pointer_size: Number(e.target.value) })
                  }
                  disabled={preferences.size_locked}
                  className="w-full"
                />
                <div className="text-center text-gray-400 text-sm mt-1">
                  {preferences.pointer_size}px
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-white font-medium">Pointer Opacity</label>
                  <button
                    onClick={() =>
                      onPreferencesChange({ opacity_locked: !preferences.opacity_locked })
                    }
                    className="p-1 rounded text-gray-400 hover:text-white transition-colors"
                    title={preferences.opacity_locked ? 'Unlock' : 'Lock'}
                  >
                    {preferences.opacity_locked ? <Lock size={16} /> : <Unlock size={16} />}
                  </button>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={preferences.pointer_opacity}
                  onChange={(e) =>
                    onPreferencesChange({ pointer_opacity: Number(e.target.value) })
                  }
                  disabled={preferences.opacity_locked}
                  className="w-full"
                />
                <div className="text-center text-gray-400 text-sm mt-1">
                  {preferences.pointer_opacity}%
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pointers' && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Select your active pointer type. Use arrow keys to switch between pointers while active.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {availablePointers.map((pointer) => (
                  <button
                    key={pointer}
                    onClick={() =>
                      onPreferencesChange({ active_pointer_type: pointer })
                    }
                    className={`p-4 rounded-lg text-left transition-all ${
                      preferences.active_pointer_type === pointer
                        ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-500'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <div className="font-medium">{POINTER_NAMES[pointer]}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'canvas' && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">Background Color</label>
                <p className="text-gray-400 text-sm mb-3">
                  Set to "transparent" to draw over your screen content, or choose a solid color for a blank canvas
                </p>
                <div className="flex gap-3 items-center">
                  {preferences.canvas_background_color !== 'transparent' && (
                    <input
                      type="color"
                      value={preferences.canvas_background_color === 'transparent' ? '#000000' : preferences.canvas_background_color}
                      onChange={(e) =>
                        onPreferencesChange({ canvas_background_color: e.target.value })
                      }
                      className="w-16 h-12 rounded-lg cursor-pointer"
                    />
                  )}
                  <input
                    type="text"
                    value={preferences.canvas_background_color}
                    onChange={(e) =>
                      onPreferencesChange({ canvas_background_color: e.target.value })
                    }
                    placeholder="transparent or #000000"
                    className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    onClick={() => onPreferencesChange({ canvas_background_color: 'transparent' })}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      preferences.canvas_background_color === 'transparent'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    Transparent
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Drawing Color</label>
                <div className="flex gap-3">
                  <input
                    type="color"
                    value={preferences.canvas_drawing_color}
                    onChange={(e) =>
                      onPreferencesChange({ canvas_drawing_color: e.target.value })
                    }
                    className="w-16 h-12 rounded-lg cursor-pointer"
                  />
                  <input
                    type="text"
                    value={preferences.canvas_drawing_color}
                    onChange={(e) =>
                      onPreferencesChange({ canvas_drawing_color: e.target.value })
                    }
                    className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
