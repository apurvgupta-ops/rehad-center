"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import { api } from "@/lib/api";
import { CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

export default function ProgramsPage() {
  const router = useRouter();
  const [programs, setPrograms] = useState<any[]>([]);

  const loadPrograms = () => api.getPrograms().then((d: any) => setPrograms(d));
  useEffect(() => { loadPrograms(); }, []);

  const handlePublish = async (id: string, status: string) => {
    await api.publishProgram(id, status === "published" ? "draft" : "published");
    loadPrograms();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this program?")) return;
    await api.deleteProgram(id);
    loadPrograms();
  };

  return (
    <div>
      <Header title="Programs" subtitle="Manage recovery programs"
        action={<Button onClick={() => router.push("/programs/new")}><Plus size={16} className="mr-2" /> New Program</Button>} />
      <div className="space-y-4">
        {programs.map((p) => (
          <Card key={p.id}>
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold">{p.name}</h3>
                  <Badge variant={p.status === "published" ? "success" : "warning"}>
                    {p.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {CONDITION_LABELS[p.condition as Condition]} &middot; {STAGE_LABELS[p.stageLabel as Stage]} &middot; {p._count?.exercises ?? 0} exercises &middot; {p.estimatedDuration} min
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => handlePublish(p.id, p.status)}>
                  {p.status === "published" ? <EyeOff size={16} /> : <Eye size={16} />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => router.push(`/programs/${p.id}`)}><Edit size={16} /></Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}><Trash2 size={16} className="text-red-500" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {programs.length === 0 && <p className="text-center text-gray-400 py-12">No programs yet. Create your first one!</p>}
      </div>
    </div>
  );
}
