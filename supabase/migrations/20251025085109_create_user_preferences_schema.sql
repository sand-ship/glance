/*
  # Create User Preferences Schema

  1. New Tables
    - `user_preferences`
      - `id` (uuid, primary key)
      - `user_id` (uuid, nullable for anonymous users)
      - `active_pointer_type` (text, default 'spotlight')
      - `pointer_size` (integer, default 150)
      - `pointer_opacity` (integer, default 100)
      - `size_locked` (boolean, default false)
      - `opacity_locked` (boolean, default false)
      - `toggle_method` (text, default 'simultaneous')
      - `modifier_keys` (jsonb, default modifier key configuration)
      - `drawing_enabled` (boolean, default false)
      - `toolbar_position` (text, default 'bottom')
      - `canvas_background_color` (text, default '#000000')
      - `canvas_drawing_color` (text, default '#ff0000')
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `pointer_configurations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, nullable for anonymous users)
      - `pointer_type` (text)
      - `display_order` (integer)
      - `is_enabled` (boolean, default true)
      - `custom_settings` (jsonb, for pointer-specific settings)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own preferences
    - Allow anonymous users to store preferences using session-based approach
*/

CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  active_pointer_type text DEFAULT 'spotlight' NOT NULL,
  pointer_size integer DEFAULT 150 NOT NULL,
  pointer_opacity integer DEFAULT 100 NOT NULL,
  size_locked boolean DEFAULT false NOT NULL,
  opacity_locked boolean DEFAULT false NOT NULL,
  toggle_method text DEFAULT 'simultaneous' NOT NULL,
  modifier_keys jsonb DEFAULT '{"primary": "Control", "secondary": "Control"}'::jsonb NOT NULL,
  drawing_enabled boolean DEFAULT false NOT NULL,
  toolbar_position text DEFAULT 'bottom' NOT NULL,
  canvas_background_color text DEFAULT '#000000' NOT NULL,
  canvas_drawing_color text DEFAULT '#ff0000' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS pointer_configurations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  pointer_type text NOT NULL,
  display_order integer NOT NULL,
  is_enabled boolean DEFAULT true NOT NULL,
  custom_settings jsonb DEFAULT '{}'::jsonb NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE pointer_configurations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own preferences"
  ON user_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences"
  ON user_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences"
  ON user_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own preferences"
  ON user_preferences FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own pointer configurations"
  ON pointer_configurations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pointer configurations"
  ON pointer_configurations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pointer configurations"
  ON pointer_configurations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own pointer configurations"
  ON pointer_configurations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow anonymous users to manage preferences using session-based approach
CREATE POLICY "Anonymous users can view preferences without user_id"
  ON user_preferences FOR SELECT
  TO anon
  USING (user_id IS NULL);

CREATE POLICY "Anonymous users can insert preferences without user_id"
  ON user_preferences FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Anonymous users can view pointer configurations without user_id"
  ON pointer_configurations FOR SELECT
  TO anon
  USING (user_id IS NULL);

CREATE POLICY "Anonymous users can insert pointer configurations without user_id"
  ON pointer_configurations FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_preferences_user_id ON user_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_pointer_configurations_user_id ON pointer_configurations(user_id);
CREATE INDEX IF NOT EXISTS idx_pointer_configurations_order ON pointer_configurations(display_order);
