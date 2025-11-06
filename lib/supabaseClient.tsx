import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ihmqkydowbrbgrojvebr.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlobXFreWRvd2JyYmdyb2p2ZWJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODQ1MDYsImV4cCI6MjA3Nzk2MDUwNn0.ZBW-pJdEoewR3EtBrEAXtdWLLsqUdO3zrcH84raxL74";
export const supabase = createClient (supabaseUrl, supabaseKey);

