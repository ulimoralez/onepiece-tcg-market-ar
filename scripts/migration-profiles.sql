-- Migration: Add User Profiles and Likes System
-- Run this on your Supabase SQL editor

-- Table: user_profiles
-- Stores user profile information
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT DEFAULT '',
  bio TEXT DEFAULT '',
  location TEXT DEFAULT '',
  profile_image_url TEXT DEFAULT '',
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: user_likes
-- Stores which users gave likes to which users
CREATE TABLE IF NOT EXISTS public.user_likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  liker_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  liked_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(liker_user_id, liked_user_id),
  CHECK (liker_user_id != liked_user_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON public.user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_username ON public.user_profiles(username);
CREATE INDEX IF NOT EXISTS idx_user_likes_liker ON public.user_likes(liker_user_id);
CREATE INDEX IF NOT EXISTS idx_user_likes_liked ON public.user_likes(liked_user_id);
CREATE INDEX IF NOT EXISTS idx_user_likes_created ON public.user_likes(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
-- 1. Everyone can view all profiles
CREATE POLICY "profiles_select_all"
  ON public.user_profiles
  FOR SELECT
  USING (true);

-- 2. Users can insert their own profile
CREATE POLICY "profiles_insert_own"
  ON public.user_profiles
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 3. Users can update only their own profile
CREATE POLICY "profiles_update_own"
  ON public.user_profiles
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4. Users can delete only their own profile
CREATE POLICY "profiles_delete_own"
  ON public.user_profiles
  FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for user_likes
-- 1. Everyone can view all likes
CREATE POLICY "likes_select_all"
  ON public.user_likes
  FOR SELECT
  USING (true);

-- 2. Authenticated users can insert likes
CREATE POLICY "likes_insert_auth"
  ON public.user_likes
  FOR INSERT
  WITH CHECK (auth.uid() = liker_user_id);

-- 3. Users can delete only their own likes
CREATE POLICY "likes_delete_own"
  ON public.user_likes
  FOR DELETE
  USING (auth.uid() = liker_user_id);

-- Function to update user profile timestamps
CREATE OR REPLACE FUNCTION public.update_user_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update user_profiles updated_at
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_user_profiles_updated_at();

-- Function to update likes_count when a like is added
CREATE OR REPLACE FUNCTION public.increment_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.user_profiles
  SET likes_count = likes_count + 1
  WHERE user_id = NEW.liked_user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to increment likes_count on new like
DROP TRIGGER IF EXISTS increment_likes_count ON public.user_likes;
CREATE TRIGGER increment_likes_count
  AFTER INSERT ON public.user_likes
  FOR EACH ROW
  EXECUTE FUNCTION public.increment_likes_count();

-- Function to update likes_count when a like is removed
CREATE OR REPLACE FUNCTION public.decrement_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.user_profiles
  SET likes_count = likes_count - 1
  WHERE user_id = OLD.liked_user_id AND likes_count > 0;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

-- Trigger to decrement likes_count on like deletion
DROP TRIGGER IF EXISTS decrement_likes_count ON public.user_likes;
CREATE TRIGGER decrement_likes_count
  AFTER DELETE ON public.user_likes
  FOR EACH ROW
  EXECUTE FUNCTION public.decrement_likes_count();

-- Storage bucket for profile images
-- (Ensure "profile-images" bucket exists in Supabase Storage)

-- 1. Users can upload to their own folder
CREATE POLICY "Users can upload profile images to their own folder"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'profile-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- 2. Public can view all profile images
CREATE POLICY "Public can view profile images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'profile-images');

-- 3. Users can delete their own profile images
CREATE POLICY "Users can delete their own profile images"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'profile-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
