"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus } from "lucide-react";
import { api } from "@/lib/api";
import { CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

export default function PatientsPage() {
  const router = useRouter();
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => { api.getPatients().then((d: any) => setPatients(d)); }, []);

  return (
    <div>
      <Header title="Patients" subtitle="Manage patient records"
        action={<Button onClick={() => router.push("/patients/new")}><Plus size={16} className="mr-2" /> New Patient</Button>} />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left text-gray-500">
            <th className="pb-3 font-medium">Code</th><th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">Surgery</th>
            <th className="pb-3 font-medium">Stage</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="py-3 font-mono text-xs">{p.patientCode}</td>
                <td className="py-3">{p.name || "—"}</td>
                <td className="py-3">{CONDITION_LABELS[p.surgeryType as Condition]}</td>
                <td className="py-3">{STAGE_LABELS[p.recoveryStage as Stage]}</td>
                <td className="py-3"><Badge variant={p.status === "active" ? "success" : "default"}>{p.status}</Badge></td>
                <td className="py-3">
                  <Button variant="ghost" size="sm" onClick={() => router.push(`/patients/${p.id}`)}>View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {patients.length === 0 && <p className="text-gray-400 text-center py-12">No patients yet</p>}
      </div>
    </div>
  );
}
