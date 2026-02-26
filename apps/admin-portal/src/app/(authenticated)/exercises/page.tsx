"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { CONDITION_LABELS } from "@rehab/shared";
import type { Condition } from "@rehab/shared";

export default function ExercisesPage() {
  const router = useRouter();
  const [exercises, setExercises] = useState<any[]>([]);

  const load = () => api.getExercises().then((d: any) => setExercises(d));
  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this exercise?")) return;
    await api.deleteExercise(id);
    load();
  };

  return (
    <div>
      <Header title="Exercises" subtitle="Manage exercise library"
        action={<Button onClick={() => router.push("/exercises/new")}><Plus size={16} className="mr-2" /> New Exercise</Button>} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exercises.map((ex) => (
          <Card key={ex.id}>
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm">{ex.title}</h3>
                  <Badge variant="default">{CONDITION_LABELS[ex.condition as Condition]}</Badge>
                  <p className="text-xs text-gray-500 mt-2">{ex.description?.slice(0, 120)}...</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(ex.id)}>
                  <Trash2 size={14} className="text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {exercises.length === 0 && <p className="text-gray-400 col-span-3 text-center py-12">No exercises yet</p>}
      </div>
    </div>
  );
}
