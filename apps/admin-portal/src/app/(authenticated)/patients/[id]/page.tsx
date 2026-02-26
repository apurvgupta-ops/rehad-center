"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { api } from "@/lib/api";
import { CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<any>(null);
  const [programs, setPrograms] = useState<any[]>([]);
  const [selectedProgram, setSelectedProgram] = useState("");

  const load = () => api.getPatient(params.id as string).then(setPatient);

  useEffect(() => { load(); }, [params.id]);
  useEffect(() => {
    if (patient) {
      api.getPrograms(`condition=${patient.surgeryType}&status=published`).then((d: any) => setPrograms(d));
    }
  }, [patient]);

  const handleAssign = async () => {
    if (!selectedProgram) return;
    await api.assignProgram(params.id as string, selectedProgram);
    setSelectedProgram("");
    load();
  };

  const handleDischarge = async () => {
    if (!confirm("Discharge this patient? This will end their TV access.")) return;
    await api.dischargePatient(params.id as string);
    load();
  };

  if (!patient) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;

  const programOptions = programs
    .filter((p: any) => !patient.assignedPrograms?.some((ap: any) => ap.programId === p.id))
    .map((p: any) => ({ value: p.id, label: p.name }));

  return (
    <div>
      <Header title={patient.name || patient.patientCode}
        action={<div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/patients")}>Back</Button>
          {patient.status === "active" && <Button variant="danger" onClick={handleDischarge}>Discharge</Button>}
        </div>} />
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader><h3 className="font-semibold">Patient Info</h3></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div><span className="text-gray-500">Code:</span> <span className="font-mono font-bold">{patient.patientCode}</span></div>
            <div><span className="text-gray-500">Status:</span> <Badge variant={patient.status === "active" ? "success" : "default"}>{patient.status}</Badge></div>
            <div><span className="text-gray-500">Surgery:</span> {CONDITION_LABELS[patient.surgeryType as Condition]}</div>
            <div><span className="text-gray-500">Stage:</span> {STAGE_LABELS[patient.recoveryStage as Stage]}</div>
            <div><span className="text-gray-500">Admitted:</span> {new Date(patient.admissionDate).toLocaleDateString()}</div>
          </CardContent>
        </Card>
        <Card className="col-span-2">
          <CardHeader><h3 className="font-semibold">Assigned Programs</h3></CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              {patient.assignedPrograms?.map((ap: any) => (
                <div key={ap.id} className="px-4 py-3 bg-gray-50 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-sm">{ap.program.name}</h4>
                    <p className="text-xs text-gray-500">{STAGE_LABELS[ap.program.stageLabel as Stage]} &middot; {ap.program.estimatedDuration} min</p>
                  </div>
                  <Badge variant="success">Assigned</Badge>
                </div>
              ))}
              {(!patient.assignedPrograms || patient.assignedPrograms.length === 0) && <p className="text-gray-400 text-sm">No programs assigned</p>}
            </div>
            {patient.status === "active" && (
              <div className="flex items-end gap-3 pt-4 border-t">
                <Select id="assignProg" label="Assign Program" options={programOptions} value={selectedProgram} onChange={(e) => setSelectedProgram(e.target.value)} />
                <Button size="sm" onClick={handleAssign} disabled={!selectedProgram}>Assign</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
