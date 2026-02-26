"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Upload } from "lucide-react";
import { api } from "@/lib/api";
import { CONDITIONS, CONDITION_LABELS } from "@rehab/shared";
import type { Condition } from "@rehab/shared";

const conditionOptions = Object.values(CONDITIONS).map((v) => ({ value: v, label: CONDITION_LABELS[v as Condition] }));

export default function NewExercisePage() {
  const router = useRouter();
  const videoRef = useRef<HTMLInputElement>(null);
  const thumbRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ title: "", condition: "", description: "", videoUrl: "", thumbnailUrl: "", tips: "" });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result: any = await api.uploadVideo(file);
      setForm((f) => ({ ...f, videoUrl: result.url }));
    } catch (err) { alert("Upload failed"); }
    finally { setUploading(false); }
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result: any = await api.uploadThumbnail(file);
      setForm((f) => ({ ...f, thumbnailUrl: result.url }));
    } catch (err) { alert("Upload failed"); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createExercise(form);
      router.push("/exercises");
    } catch (err) { alert(err instanceof Error ? err.message : "Failed to save"); }
    finally { setSaving(false); }
  };

  return (
    <div>
      <Header title="New Exercise" action={<Button variant="outline" onClick={() => router.push("/exercises")}>Cancel</Button>} />
      <Card>
        <CardHeader><h3 className="font-semibold">Exercise Details</h3></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <Input id="title" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <Select id="condition" label="Condition" options={conditionOptions} value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" rows={3}
                value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Video</label>
              <input ref={videoRef} type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
              <div className="flex items-center gap-3">
                <Button type="button" variant="outline" onClick={() => videoRef.current?.click()} disabled={uploading}>
                  <Upload size={16} className="mr-2" /> {uploading ? "Uploading..." : "Upload Video"}
                </Button>
                {form.videoUrl && <span className="text-sm text-green-600">Video uploaded</span>}
              </div>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Thumbnail</label>
              <input ref={thumbRef} type="file" accept="image/*" className="hidden" onChange={handleThumbUpload} />
              <Button type="button" variant="outline" size="sm" onClick={() => thumbRef.current?.click()}>
                Upload Thumbnail
              </Button>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Tips</label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" rows={2}
                value={form.tips} onChange={(e) => setForm({ ...form, tips: e.target.value })} />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={saving || !form.title || !form.condition || !form.videoUrl}>
                {saving ? "Saving..." : "Create Exercise"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
