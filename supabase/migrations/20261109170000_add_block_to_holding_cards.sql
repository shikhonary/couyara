-- Add optional block column to holding_cards
ALTER TABLE public.holding_cards
ADD COLUMN IF NOT EXISTS block TEXT;
