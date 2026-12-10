import { supabase } from "../config/supabase.js";

export async function findAll() {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  if (error) throw error;
  return data;
}
