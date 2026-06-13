"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Shield, Mail, Key, Users, Trophy,
  ClipboardCheck, BarChart3, Award, BookOpen, ChevronLeft,
  ChevronRight, Zap, UserCircle, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile", href: "/profile", icon: UserCircle },
  { title: "Threat Library", href: "/threat-library", icon: BookOpen },
  { title: "Inbox Defender", href: "/inbox-defender", icon: Mail, badge: "New" },
  { title: "Password Lab", href: "/password-lab", icon: Key },
  { title: "Social Engineering", href: "/social-engineering", icon: Users },
  { title: "Challenge Hub", href: "/challenge-hub", icon: Trophy },
  { title: "Assessment", href: "/threat-assessment", icon: ClipboardCheck },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Certification", href: "/certification", icon: Award },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const profile = user!.profile;
  const xpProgress = Math.round((profile.xp / profile.xpToNext) * 100);

  function handleLogout() {
    logout();
    router.push("/sign-in");
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 z-40 h-screen glass-card border-r border-white/8 flex flex-col hidden lg:flex"
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/8">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/20 neon-purple shrink-0">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="text-lg font-bold gradient-text">THREATIQ</h1>
            <p className="text-[10px] text-text-secondary -mt-0.5">Human Firewall Platform</p>
          </motion.div>
        )}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group relative",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn("w-4 h-4 shrink-0 relative z-10", isActive && "text-primary")} />
              {!collapsed && (
                <span className="relative z-10 truncate">{item.title}</span>
              )}
              {!collapsed && item.badge && (
                <span className="relative z-10 ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-cyan/20 text-cyan font-medium">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/8">
        {!collapsed && (
          <div className="glass-card rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-medium text-text-primary">Level {profile.level}</span>
              <span className="text-[10px] text-text-secondary ml-auto">
                {profile.xp.toLocaleString()} XP
              </span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-electric rounded-full transition-all"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 mb-2 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition-all text-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full py-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-all"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </motion.aside>
  );
}
