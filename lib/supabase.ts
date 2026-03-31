import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kgnnjexrialbsojhybcb.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtnbm5qZXhyaWFsYnNvamh5YmNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5ODUyMjIsImV4cCI6MjA5MDU2MTIyMn0.vzjq6tva9tWAAux-fgjyvbwuCFmlVUnGtbkgaZ_tAnQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);