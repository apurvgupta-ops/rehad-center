"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { api } from "@/lib/api";
import { CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

export default function ProgramDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [program, setProgram] = useState<any>(null);

  useEffect(() => { api.getProgram(params.id as string).then(setProgram); }, [params.id]);

  if (!program) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;

  return (
    <div>
      <Header title={program.name}
        action={<div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/programs")}>Back</Button>
          <Button onClick={async () => { await api.publishProgram(program.id, program.status === "published" ? "draft" : "published"); api.getProgram(program.id).then(setProgram); }}>
            {program.status === "published" ? "Unpublish" : "Publish"}
          </Button>
        </div>} />
      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader><h3 className="font-semibold">Details</h3></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div><span className="text-gray-500">Status:</span> <Badge variant={program.status === "published" ? "success" : "warning"}>{program.status}</Badge></div>
            <div><span className="text-gray-500">Condition:</span> {CONDITION_LABELS[program.condition as Condition]}</div>
            <div><span className="text-gray-500">Stage:</span> {STAGE_LABELS[program.stageLabel as Stage]}</div>
            <div><span className="text-gray-500">Duration:</span> {program.estimatedDuration} min</div>
            <div><span className="text-gray-500">Exercises:</span> {program.exercises?.length ?? 0}</div>
          </CardContent>
        </Card>
        <Card className="col-span-2">
          <CardHeader><h3 className="font-semibold">Exercises</h3></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {program.exercises?.map((pe: any, i: number) => (
                <div key={pe.id} className="flex items-center gap-4 px-4 py-3 bg-gray-50 rounded-lg">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <div><h4 className="font-medium text-sm">{pe.exercise.title}</h4><p className="text-xs text-gray-500">{pe.exercise.description?.slice(0, 100)}</p></div>
                </div>
              ))}
              {(!program.exercises || program.exercises.length === 0) && <p className="text-gray-400 text-center py-4">No exercises added</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
