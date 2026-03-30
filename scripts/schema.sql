-- OnePieceMarket AR - Database Schema for Supabase

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: cards
-- Stores One Piece TCG card listings
CREATE TABLE IF NOT EXISTS public.cards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  set TEXT NOT NULL,
  condition TEXT NOT NULL CHECK (
    condition IN (
      'mint',
      'near-mint',
      'lightly-played',
      'moderately-played',
      'heavily-played'
    )
  ),
  price NUMERIC NOT NULL CHECK (price > 0),
  description TEXT DEFAULT '',
  images TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_cards_user_id ON public.cards(user_id);
CREATE INDEX IF NOT EXISTS idx_cards_created_at ON public.cards(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cards_name ON public.cards(name);

-- Enable Row Level Security
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- 1. Everyone can see all cards
CREATE POLICY "cards_select_all"
  ON public.cards
  FOR SELECT
  USING (true);

-- 2. Users can insert only their own cards
CREATE POLICY "cards_insert_own"
  ON public.cards
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 3. Users can update only their own cards
CREATE POLICY "cards_update_own"
  ON public.cards
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4. Users can delete only their own cards
CREATE POLICY "cards_delete_own"
  ON public.cards
  FOR DELETE
  USING (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on card update
CREATE TRIGGER update_cards_updated_at
  BEFORE UPDATE ON public.cards
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Storage bucket policies for card-images
-- Note: Create the "card-images" bucket first in Supabase Storage!

-- 1. Users can upload to their own folder
CREATE POLICY "Users can upload to their own folder"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- 2. Public can view all images
CREATE POLICY "Public can view all images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'card-images');

-- 3. Users can delete their own uploads
CREATE POLICY "Users can delete their own uploads"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Sample data (optional - remove in production)
-- Uncomment to add sample cards for testing
/*
INSERT INTO public.cards (user_id, name, set, condition, price, description, images)
SELECT 
  auth.uid(),
  'Monkey D. Luffy',
  'OP-01 Romance Dawn',
  'near-mint',
  5000,
  'Rare P version. Great condition!',
  ARRAY['https://example.com/luffy.jpg']
WHERE EXISTS (SELECT 1 FROM auth.users LIMIT 1);
*/
