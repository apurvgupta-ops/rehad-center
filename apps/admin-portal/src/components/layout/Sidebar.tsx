"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Dumbbell, ListVideo, GraduationCap, Users, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/programs", label: "Program Builder", icon: ListVideo },
  { href: "/exercises", label: "Exercises", icon: Dumbbell },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/patients", label: "Patients", icon: Users },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-sidebar min-h-screen flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-sidebar text-lg">R</div>
          <div>
            <h2 className="text-white font-bold text-sm">Recovery Portal</h2>
            <p className="text-gray-400 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}
              className={cn("flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                active ? "bg-primary text-white" : "text-gray-300 hover:bg-sidebar-hover hover:text-white")}>
              <Icon size={20} /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        {user && <p className="text-gray-400 text-xs mb-3 px-4">{user.email}</p>}
        <button onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors w-full">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
};
