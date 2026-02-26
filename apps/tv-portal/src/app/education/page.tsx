"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TVHeader } from "@/components/layout/TVHeader";
import { FocusableButton } from "@/components/tv/FocusableButton";
import { useTVNavigation } from "@/hooks/useTVNavigation";
import { api } from "@/lib/api";

export default function EducationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => { api.getEducationCategories().then((d: any) => setCategories(d)); }, []);

  const { focusIndex } = useTVNavigation(categories.length + 1);

  return (
    <div className="flex flex-col h-full">
      <TVHeader title="Education" />
      <div className="flex-1 px-12 py-8">
        <div className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <button key={cat.id} data-focus-index={i} className="tv-card text-left"
              onClick={() => router.push(token ? `/education/${cat.id}?token=${token}` : `/education/${cat.id}`)}>
              <h3 className="text-tv-sm font-bold mb-2">{cat.name}</h3>
              <p className="text-tv-xs text-gray-400">{cat.videos?.length ?? 0} videos</p>
            </button>
          ))}
        </div>
      </div>
      <div className="px-12 py-6">
        <FocusableButton focusIndex={categories.length} variant="outline" onClick={() => router.back()}>
          Back
        </FocusableButton>
      </div>
    </div>
  );
}
