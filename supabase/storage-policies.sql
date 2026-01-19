-- DreamPay.io Storage Buckets Setup
-- Run this in Supabase SQL Editor after creating the buckets in the Dashboard

-- Storage bucket policies for dream-videos
CREATE POLICY "Dream videos are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'dream-videos');

CREATE POLICY "Authenticated users can upload dream videos"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'dream-videos' 
    AND auth.role() = 'authenticated'
);

-- Storage bucket policies for dream-thumbnails
CREATE POLICY "Dream thumbnails are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'dream-thumbnails');

CREATE POLICY "Authenticated users can upload thumbnails"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'dream-thumbnails' 
    AND auth.role() = 'authenticated'
);

-- Storage bucket policies for dream-scenes
CREATE POLICY "Dream scenes are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'dream-scenes');

CREATE POLICY "Authenticated users can upload scenes"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'dream-scenes' 
    AND auth.role() = 'authenticated'
);

-- Storage bucket policies for voice-recordings
CREATE POLICY "Voice recordings accessible by owner"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'voice-recordings'
    AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can upload voice recordings"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'voice-recordings' 
    AND auth.role() = 'authenticated'
);

-- Storage bucket policies for user-avatars
CREATE POLICY "Avatars are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'user-avatars');

CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'user-avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'user-avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'user-avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);
