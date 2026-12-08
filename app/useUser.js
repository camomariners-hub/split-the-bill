"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// The signed-in user, null when signed out, or undefined while loading.
export default function useUser() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    if (!supabase) {
      setUser(null);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return user;
}
