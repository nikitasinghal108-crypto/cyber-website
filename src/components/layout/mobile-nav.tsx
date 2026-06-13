"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, BookOpen, Mail, Trophy, UserCircle, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/auth-context";

const items = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
  { href: "/inbox-defender", icon: Mail, label: "Inbox" },
  { href: "/threat-library", icon: BookOpen, label: "Threats" },
  { href: "/challenge-hub", icon: Trophy, label: "Hub" },
  { href: "/profile", icon: UserCircle, label: "Profile" },
];

export function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/sign-in");
  }

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/8 px-2 py-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] transition-colors",
                isActive ? "text-primary" : "text-text-secondary"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] text-text-secondary"
        >
          <LogOut className="w-5 h-5" />
          Exit
        </button>
      </div>
    </nav>
  );
}
