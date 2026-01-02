import {createClient} from "@supabase/supabase-js";
import { useSession } from "@clerk/clerk-react";

export default function Supabase () {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const { session } = useSession();

  // Provide clerk jwt to supabase as the third parameter
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    accessToken: () => session?.getToken({ template: "supabase"})
  });
  return supabase;
}
