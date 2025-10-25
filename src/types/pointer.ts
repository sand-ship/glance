export type PointerType =
  | 'spotlight'
  | 'spotlight_row'
  | 'spotlight_column'
  | 'green_laser'
  | 'red_laser'
  | 'pointer_rod'
  | 'hand_pointer'
  | 'loupe'
  | 'blur_spot'
  | 'blur_row'
  | 'blur_column'
  | 'cross'
  | 'highlight_row'
  | 'highlight_column'
  | 'focus_line'
  | 'cat'
  | 'mitsudomoe'
  | 'gun_sight'
  | 'barrier';

export interface PointerConfig {
  id: string;
  pointer_type: PointerType;
  display_order: number;
  is_enabled: boolean;
  custom_settings: Record<string, unknown>;
}

export interface UserPreferences {
  id: string;
  active_pointer_type: PointerType;
  pointer_size: number;
  pointer_opacity: number;
  size_locked: boolean;
  opacity_locked: boolean;
  toggle_method: 'simultaneous' | 'long_press';
  modifier_keys: {
    primary: string;
    secondary: string;
  };
  drawing_enabled: boolean;
  toolbar_position: 'top' | 'bottom' | 'left' | 'right';
  canvas_background_color: string;
  canvas_drawing_color: string;
}

export interface DrawPath {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  width: number;
}
