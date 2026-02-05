import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Verification = {
  id: string;
  worker_id: string;
  status: "pending" | "approved" | "rejected";
  dni_front_path: string;
  selfie_path: string;
};

export default function AdminHome() {
  const [items, setItems] = useState<Verification[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("verification_requests")
      .select("*")
      .order("created_at", { ascending: false });

    setItems(data ?? []);
    setLoading(false);
  }

  async function updateStatus(id: string, status: "approved" | "rejected") {
    await supabase
      .from("verification_requests")
      .update({ status })
      .eq("id", id);

    load();
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return <div className="p-6">Cargando verificaciones…</div>;
  }

  return (
    <div className="mx-auto max-w-4xl p-6 space-y-4">
      <h1 className="text-2xl font-bold">Panel Admin – Verificaciones</h1>

      {items.map((v) => (
        <Card key={v.id}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">
              Worker ID: {v.worker_id}
            </CardTitle>
            <Badge
              variant={
                v.status === "approved"
                  ? "default"
                  : v.status === "rejected"
                  ? "destructive"
                  : "secondary"
              }
            >
              {v.status}
            </Badge>
          </CardHeader>

          <CardContent className="flex gap-2">
            <Button
              size="sm"
              onClick={() => updateStatus(v.id, "approved")}
              disabled={v.status === "approved"}
            >
              Aprobar
            </Button>

            <Button
              size="sm"
              variant="destructive"
              onClick={() => updateStatus(v.id, "rejected")}
              disabled={v.status === "rejected"}
            >
              Rechazar
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
