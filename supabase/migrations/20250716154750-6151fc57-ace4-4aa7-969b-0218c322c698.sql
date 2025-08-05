-- Enable real-time for expenses table
ALTER PUBLICATION supabase_realtime ADD TABLE public.expenses;

-- Ensure full row data is captured during updates
ALTER TABLE public.expenses REPLICA IDENTITY FULL;