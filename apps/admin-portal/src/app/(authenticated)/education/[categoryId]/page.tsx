"use client";
import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Upload, Trash2, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";

export default function CategoryVideosPage() {
  const params = useParams();
  const router = useRouter();
  const videoRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<any>(null);
  const [form, setForm] = useState({ title: "", description: "", videoUrl: "" });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => api.getCategory(params.categoryId as string).then(setCategory);
  useEffect(() => { load(); }, [params.categoryId]);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result: any = await api.uploadVideo(file);
      setForm((f) => ({ ...f, videoUrl: result.url }));
    } catch { alert("Upload failed"); }
    finally { setUploading(false); }
  };

  const handleAddVideo = async () => {
    if (!form.title || !form.videoUrl) return;
    setSaving(true);
    await api.createEducationVideo({ ...form, categoryId: params.categoryId });
    setForm({ title: "", description: "", videoUrl: "" });
    setSaving(false);
    load();
  };

  const handlePublish = async (id: string, status: string) => {
    await api.publishEducationVideo(id, status === "published" ? "draft" : "published");
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this video?")) return;
    await api.deleteEducationVideo(id);
    load();
  };

  if (!category) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;

  return (
    <div>
      <Header title={category.name}
        action={<Button variant="outline" onClick={() => router.push("/education")}><ArrowLeft size={16} className="mr-2" /> Back</Button>} />
      <Card className="mb-6">
        <CardContent className="space-y-4 py-4">
          <h3 className="font-semibold text-sm">Add New Video</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input id="vTitle" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <Input id="vDesc" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="flex items-center gap-4">
            <input ref={videoRef} type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
            <Button variant="outline" size="sm" onClick={() => videoRef.current?.click()} disabled={uploading}>
              <Upload size={16} className="mr-2" /> {uploading ? "Uploading..." : "Upload Video"}
            </Button>
            {form.videoUrl && <span className="text-sm text-green-600">Ready</span>}
            <Button size="sm" onClick={handleAddVideo} disabled={saving || !form.title || !form.videoUrl}>Add Video</Button>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-3">
        {category.videos?.map((v: any) => (
          <Card key={v.id}>
            <CardContent className="flex items-center justify-between py-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-sm">{v.title}</h4>
                  <Badge variant={v.status === "published" ? "success" : "warning"}>{v.status}</Badge>
                </div>
                {v.description && <p className="text-xs text-gray-500 mt-1">{v.description}</p>}
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" onClick={() => handlePublish(v.id, v.status)}>
                  {v.status === "published" ? <EyeOff size={14} /> : <Eye size={14} />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(v.id)}>
                  <Trash2 size={14} className="text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {(!category.videos || category.videos.length === 0) && <p className="text-gray-400 text-center py-8">No videos in this category</p>}
      </div>
    </div>
  );
}
