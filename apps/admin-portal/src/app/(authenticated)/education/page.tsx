"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Plus, Trash2, FolderOpen } from "lucide-react";
import { api } from "@/lib/api";

export default function EducationPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [newCat, setNewCat] = useState("");
  const [adding, setAdding] = useState(false);

  const load = () => api.getCategories().then((d: any) => setCategories(d));
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!newCat.trim()) return;
    setAdding(true);
    await api.createCategory({ name: newCat, sortOrder: categories.length + 1 });
    setNewCat("");
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category and all its videos?")) return;
    await api.deleteCategory(id);
    load();
  };

  return (
    <div>
      <Header title="Education" subtitle="Manage education categories and videos" />
      <Card className="mb-6">
        <CardContent className="flex items-end gap-4 py-4">
          <Input id="newCat" label="New Category" placeholder="e.g. Pain Management" value={newCat} onChange={(e) => setNewCat(e.target.value)} />
          <Button onClick={handleAdd} disabled={adding}><Plus size={16} className="mr-2" /> Add</Button>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <Card key={cat.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => router.push(`/education/${cat.id}`)}>
            <CardContent className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <FolderOpen size={20} className="text-primary" />
                <div>
                  <h3 className="font-semibold text-sm">{cat.name}</h3>
                  <p className="text-xs text-gray-500">{cat._count?.videos ?? 0} videos</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleDelete(cat.id); }}>
                <Trash2 size={14} className="text-red-500" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
