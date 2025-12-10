import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://anrzhbrkaiqhtypstivp.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFucnpoYnJrYWlxaHR5cHN0aXZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MjYxMzUsImV4cCI6MjA4MDAwMjEzNX0.5quu-Psdab1RVrzj3dNe9fvU0r1hCisKqxOH2NLP1Jk";

export const supabase = createClient(supabaseUrl, supabaseKey);
