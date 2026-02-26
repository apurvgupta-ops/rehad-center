"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TVHeader } from "@/components/layout/TVHeader";
import { ProgramCard } from "@/components/tv/ProgramCard";
import { FocusableButton } from "@/components/tv/FocusableButton";
import { useTVNavigation } from "@/hooks/useTVNavigation";
import { api } from "@/lib/api";
import { CONDITION_LABELS, STAGE_LABELS } from "@rehab/shared";
import type { Condition, Stage } from "@rehab/shared";

export default function ProgramsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const condition = searchParams.get("condition") as Condition | null;
  const stage = searchParams.get("stage") as Stage | null;
  const [programs, setPrograms] = useState<any[]>([]);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const data: any = condition
          ? await api.getPrograms(condition)
          : await api.getPrograms();
        const filtered = stage
          ? data.filter((p: any) => p.stageLabel === stage)
          : data;
        setPrograms(filtered);
      } catch (err) {
        console.error("Failed to load programs:", err);
      }
    };
    fetchPrograms();
  }, [condition, stage]);

  const { focusIndex } = useTVNavigation(programs.length + 1);

  const title = condition
    ? CONDITION_LABELS[condition] || "Programs"
    : "All Programs";
  const subtitle = stage ? STAGE_LABELS[stage] : undefined;

  const buildLink = (path: string) => {
    return token ? `${path}?token=${token}` : path;
  };

  return (
    <div className="flex flex-col h-full">
      <TVHeader title={subtitle ? `${title} — ${subtitle}` : title} />
      <div className="flex-1 px-12 py-8 overflow-y-auto">
        <div className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
          {programs.map((p, i) => (
            <ProgramCard
              key={p.id}
              name={p.name}
              duration={p.estimatedDuration}
              exerciseCount={p._count?.exercises ?? p.exercises?.length ?? 0}
              focusIndex={i}
              onClick={() => router.push(buildLink(`/programs/${p.id}`))}
            />
          ))}
        </div>
        {programs.length === 0 && (
          <p className="text-center text-tv-base text-gray-400 mt-20">
            No programs available
          </p>
        )}
      </div>
      <div className="px-12 py-6">
        <FocusableButton
          focusIndex={programs.length}
          variant="outline"
          onClick={() => router.back()}
        >
          Back
        </FocusableButton>
      </div>
    </div>
  );
}
