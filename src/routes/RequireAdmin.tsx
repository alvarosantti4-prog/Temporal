import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";

export function RequireAdmin({ children }: { children: JSX.Element }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkAdmin() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setAllowed(false);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      setAllowed(profile?.role === "admin");
    }

    checkAdmin();
  }, []);

  if (allowed === null) return null;
  if (!allowed) return <Navigate to="/" replace />;

  return children;
}
