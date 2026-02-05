import { supabase } from "@/lib/supabaseClient";

export async function getWorkerVerificationStatus(userId: string) {
  const { data, error } = await supabase
    .from("verification_requests")
    .select("status")
    .eq("worker_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  // Si nunca envió verificación
  if (!data) return "none";

  return data.status as "pending" | "approved" | "rejected";
}
