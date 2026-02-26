import { Card, CardContent } from "./Card";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps { title: string; value: number; icon: LucideIcon; color?: string; }

export const StatsCard = ({ title, value, icon: Icon, color = "text-primary" }: StatsCardProps) => {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 py-6">
        <div className={`p-3 rounded-lg bg-primary-50 ${color}`}><Icon size={24} /></div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
};
