import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vqpbfjvxagcnhfoqksan.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxcGJmanZ4YWdjbmhmb3Frc2FuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3ODMyMjMsImV4cCI6MjA3NjM1OTIyM30.YfRhILXue7rxJmw2AfM-q8bY-CyqHhqRC_KIm5-vGgY';

export const supabase = createClient(supabaseUrl, supabaseKey);
