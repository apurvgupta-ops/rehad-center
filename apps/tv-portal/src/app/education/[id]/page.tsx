"use client";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { TVHeader } from "@/components/layout/TVHeader";
import { VideoPlayer } from "@/components/tv/VideoPlayer";
import { FocusableButton } from "@/components/tv/FocusableButton";
import { api } from "@/lib/api";

export default function EducationVideoPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [category, setCategory] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api"}/education/categories/${params.id}`)
      .then((r) => r.json()).then((d) => { if (d.success) setCategory(d.data); });
  }, [params.id]);

  const videos = category?.videos?.filter((v: any) => v.status === "published") ?? [];
  const current = videos[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < videos.length - 1) { setCurrentIndex((i) => i + 1); setVideoEnded(false); }
  }, [currentIndex, videos.length]);

  if (!category) return <div className="flex items-center justify-center h-full text-tv-lg">Loading...</div>;

  return (
    <div className="flex flex-col h-full">
      <TVHeader title={category.name} />
      <div className="flex-1 px-12 py-6 min-h-0">
        {current ? (
          <VideoPlayer src={current.videoUrl} title={current.title}
            onComplete={() => setVideoEnded(true)}
            onNext={currentIndex < videos.length - 1 ? handleNext : undefined}
          />
        ) : (
          <p className="text-center text-tv-base text-gray-400 mt-20">No videos available</p>
        )}
      </div>
      <div className="px-12 py-6 flex gap-4">
        {videoEnded && (
          <FocusableButton focusIndex={10} onClick={() => { setVideoEnded(false); }}>
            Replay
          </FocusableButton>
        )}
        <FocusableButton focusIndex={11} variant="outline" onClick={() => router.push(token ? `/dashboard?token=${token}` : "/dashboard")}>
          Return to Home
        </FocusableButton>
      </div>
    </div>
  );
}
