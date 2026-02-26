"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { StatsCard } from "@/components/ui/StatsCard";
import { ListVideo, Dumbbell, Video, Users, UserCheck } from "lucide-react";
import { api } from "@/lib/api";
import type { DashboardStats } from "@rehab/shared";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => { api.getDashboard().then((d: any) => setStats(d)); }, []);

  if (!stats) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;

  return (
    <div>
      <Header title="Dashboard" subtitle="Overview of your recovery portal" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatsCard title="Total Programs" value={stats.totalPrograms} icon={ListVideo} />
        <StatsCard title="Total Exercises" value={stats.totalExercises} icon={Dumbbell} />
        <StatsCard title="Total Videos" value={stats.totalVideos} icon={Video} />
        <StatsCard title="Total Patients" value={stats.totalPatients} icon={Users} />
        <StatsCard title="Active Patients" value={stats.activePatients} icon={UserCheck} />
      </div>
    </div>
  );
}
