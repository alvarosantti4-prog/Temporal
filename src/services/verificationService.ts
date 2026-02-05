import { supabase } from "@/lib/supabaseClient";

function getExt(file: File) {
  const parts = file.name.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase() : "jpg";
}

export async function uploadVerificationFiles(params: {
  userId: string;
  dniFront: File;
  selfie: File;
}) {
  const { userId, dniFront, selfie } = params;

  const dniPath = `${userId}/dni_front.${getExt(dniFront)}`;
  const selfiePath = `${userId}/selfie.${getExt(selfie)}`;

  const { error: dniErr } = await supabase.storage
    .from("verifications")
    .upload(dniPath, dniFront, { upsert: true });

  if (dniErr) throw new Error(dniErr.message);

  const { error: selfieErr } = await supabase.storage
    .from("verifications")
    .upload(selfiePath, selfie, { upsert: true });

  if (selfieErr) throw new Error(selfieErr.message);

  return { dniPath, selfiePath };
}

export async function createVerificationRequest(params: {
  userId: string;
  dniPath: string;
  selfiePath: string;
}) {
  const { userId, dniPath, selfiePath } = params;

  const { error } = await supabase.from("verification_requests").insert({
    worker_id: userId,
    status: "pending",
    dni_front_path: dniPath,
    selfie_path: selfiePath,
  });

  if (error) throw new Error(error.message);
}
