"use client";
import { useState } from "react";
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

export default function NewPatientPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", surgeryType: "", admissionDate: new Date().toISOString().split("T")[0], recoveryStage: "day_1_2" });
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const patient: any = await api.createPatient(form);
      setResult(patient);
    } catch (err) { alert(err instanceof Error ? err.message : "Failed to create"); }
    finally { setSaving(false); }
  };

  if (result) {
    return (
      <div>
        <Header title="Patient Created" />
        <Card>
          <CardContent className="py-8 text-center space-y-4">
            <div className="text-6xl text-green-500">✓</div>
            <h2 className="text-xl font-bold">Patient Created Successfully</h2>
            <p className="text-gray-500">Patient Code:</p>
            <p className="text-3xl font-mono font-bold text-primary">{result.patientCode}</p>
            <p className="text-sm text-gray-400">Share this code with the patient for TV access</p>
            <div className="flex gap-3 justify-center mt-6">
              <Button variant="outline" onClick={() => router.push("/patients")}>View All Patients</Button>
              <Button onClick={() => router.push(`/patients/${result.id}`)}>Patient Details</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Header title="New Patient" action={<Button variant="outline" onClick={() => router.push("/patients")}>Cancel</Button>} />
      <Card>
        <CardHeader><h3 className="font-semibold">Patient Details</h3></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
            <Input id="name" label="Name (optional)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Select id="surgery" label="Surgery Type" options={conditionOptions} value={form.surgeryType} onChange={(e) => setForm({ ...form, surgeryType: e.target.value })} />
            <Input id="date" label="Admission Date" type="date" value={form.admissionDate} onChange={(e) => setForm({ ...form, admissionDate: e.target.value })} />
            <Select id="stage" label="Recovery Stage" options={stageOptions} value={form.recoveryStage} onChange={(e) => setForm({ ...form, recoveryStage: e.target.value })} />
            <div className="flex justify-end">
              <Button type="submit" disabled={saving || !form.surgeryType}>
                {saving ? "Creating..." : "Create Patient"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
