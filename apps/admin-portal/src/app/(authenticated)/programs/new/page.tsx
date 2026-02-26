"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { api } from "@/lib/api";
import { CONDITIONS, STAGES, CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

const conditionOptions = Object.values(CONDITIONS).map((v) => ({ value: v, label: CONDITION_LABELS[v as Condition] }));
const stageOptions = Object.values(STAGES).map((v) => ({ value: v, label: STAGE_LABELS[v as Stage] }));

export default function NewProgramPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", condition: "", stageLabel: "", estimatedDuration: 15 });
  const [exercises, setExercises] = useState<any[]>([]);
  const [availableExercises, setAvailableExercises] = useState<any[]>([]);
  const [selectedExercises, setSelectedExercises] = useState<{ exerciseId: string; sequenceOrder: number }[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (form.condition) {
      api.getExercises(`condition=${form.condition}`).then((d: any) => setAvailableExercises(d));
    }
  }, [form.condition]);

  const toggleExercise = (id: string) => {
    setSelectedExercises((prev) => {
      const exists = prev.find((e) => e.exerciseId === id);
      if (exists) return prev.filter((e) => e.exerciseId !== id).map((e, i) => ({ ...e, sequenceOrder: i + 1 }));
      return [...prev, { exerciseId: id, sequenceOrder: prev.length + 1 }];
    });
  };

  const handleSave = async (publish: boolean) => {
    setSaving(true);
    try {
      const program: any = await api.createProgram(form);
      if (selectedExercises.length > 0) await api.updateProgramExercises(program.id, { exercises: selectedExercises });
      if (publish) await api.publishProgram(program.id, "published");
      router.push("/programs");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Header title="Create New Program" subtitle={`Step ${step} of 3`} />
      {step === 1 && (
        <Card>
          <CardHeader><h3 className="font-semibold">Program Details</h3></CardHeader>
          <CardContent className="space-y-4">
            <Input id="name" label="Program Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <Select id="condition" label="Condition" options={conditionOptions} value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} />
            <Select id="stage" label="Stage" options={stageOptions} value={form.stageLabel} onChange={(e) => setForm({ ...form, stageLabel: e.target.value })} />
            <Input id="duration" label="Estimated Duration (minutes)" type="number" value={form.estimatedDuration} onChange={(e) => setForm({ ...form, estimatedDuration: parseInt(e.target.value) || 0 })} />
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!form.name || !form.condition || !form.stageLabel}>Next</Button>
            </div>
          </CardContent>
        </Card>
      )}
      {step === 2 && (
        <Card>
          <CardHeader><h3 className="font-semibold">Add Exercises ({selectedExercises.length} selected)</h3></CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {availableExercises.map((ex) => {
                const isSelected = selectedExercises.some((s) => s.exerciseId === ex.id);
                return (
                  <button key={ex.id} onClick={() => toggleExercise(ex.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${isSelected ? "border-primary bg-primary-50" : "border-gray-200 hover:bg-gray-50"}`}>
                    <div className="flex items-center justify-between">
                      <div><h4 className="font-medium text-sm">{ex.title}</h4><p className="text-xs text-gray-500">{ex.description?.slice(0, 80)}...</p></div>
                      {isSelected && <span className="text-primary font-bold">#{selectedExercises.findIndex((s) => s.exerciseId === ex.id) + 1}</span>}
                    </div>
                  </button>
                );
              })}
              {availableExercises.length === 0 && <p className="text-gray-400 text-center py-8">No exercises found for this condition</p>}
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Review</Button>
            </div>
          </CardContent>
        </Card>
      )}
      {step === 3 && (
        <Card>
          <CardHeader><h3 className="font-semibold">Review Program</h3></CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div><dt className="text-gray-500">Name</dt><dd className="font-medium">{form.name}</dd></div>
              <div><dt className="text-gray-500">Condition</dt><dd className="font-medium">{CONDITION_LABELS[form.condition as Condition]}</dd></div>
              <div><dt className="text-gray-500">Stage</dt><dd className="font-medium">{STAGE_LABELS[form.stageLabel as Stage]}</dd></div>
              <div><dt className="text-gray-500">Duration</dt><dd className="font-medium">{form.estimatedDuration} min</dd></div>
              <div><dt className="text-gray-500">Exercises</dt><dd className="font-medium">{selectedExercises.length}</dd></div>
            </dl>
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => handleSave(false)} disabled={saving}>Save as Draft</Button>
                <Button onClick={() => handleSave(true)} disabled={saving}>Publish</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
