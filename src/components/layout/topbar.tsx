"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, Flame, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

export function Topbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const profile = user!.profile;

  function handleLogout() {
    logout();
    router.push("/sign-in");
  }

  return (
    <header className="sticky top-0 z-30 h-16 glass-card border-b border-white/8 flex items-center justify-between px-6">
      <div className="relative w-full max-w-md hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <Input placeholder="Search threats, modules, assessments..." className="pl-10 bg-white/3" />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        {profile.stats.securityStreak > 0 && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-400">
              {profile.stats.securityStreak} day streak
            </span>
          </div>
        )}

        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </button>

        <Link
          href="/profile"
          className="flex items-center gap-3 pl-4 border-l border-white/8 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-electric flex items-center justify-center text-xs font-bold text-white">
            {profile.avatar}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-text-primary">{profile.name}</p>
            <p className="text-xs text-text-secondary">{profile.role}</p>
          </div>
          <Badge variant="secondary" className="hidden lg:inline-flex">{profile.department}</Badge>
        </Link>

        <Button variant="ghost" size="icon" onClick={handleLogout} className="hidden sm:flex" title="Logout">
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
