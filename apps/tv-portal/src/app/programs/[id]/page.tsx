"use client";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { TVHeader } from "@/components/layout/TVHeader";
import { VideoPlayer } from "@/components/tv/VideoPlayer";
import { FocusableButton } from "@/components/tv/FocusableButton";
import { api } from "@/lib/api";

export default function ProgramExecutionPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [program, setProgram] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    api.getProgram(params.id as string).then(setProgram);
  }, [params.id]);

  const exercises = program?.exercises ?? [];
  const current = exercises[currentIndex]?.exercise;

  const handleNext = useCallback(() => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setCompleted(true);
    }
  }, [currentIndex, exercises.length]);

  if (!program) return <div className="flex items-center justify-center h-full text-tv-lg">Loading...</div>;

  if (completed) {
    return (
      <div className="flex flex-col h-full">
        <TVHeader title="Program Complete" />
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <div className="text-tv-3xl">✓</div>
          <h2 className="text-tv-xl font-bold">Well Done!</h2>
          <p className="text-tv-base text-gray-300">You have completed {program.name}</p>
          <div className="flex gap-6 mt-8">
            <FocusableButton focusIndex={0} onClick={() => { setCurrentIndex(0); setCompleted(false); }}>
              Replay Program
            </FocusableButton>
            <FocusableButton focusIndex={1} variant="accent" onClick={() => router.push(token ? `/dashboard?token=${token}` : "/dashboard")}>
              Return to Menu
            </FocusableButton>
            <FocusableButton focusIndex={2} variant="outline" onClick={() => router.push(token ? `/education?token=${token}` : "/education")}>
              Education
            </FocusableButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <TVHeader title={`${program.name} — Exercise ${currentIndex + 1} of ${exercises.length}`} />
      <div className="flex-1 px-12 py-6 min-h-0">
        {current && (
          <VideoPlayer src={current.videoUrl} title={current.title}
            tips={current.tips} onComplete={() => {}} onNext={handleNext}
          />
        )}
      </div>
    </div>
  );
}
