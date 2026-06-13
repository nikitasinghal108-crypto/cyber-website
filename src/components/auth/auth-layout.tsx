"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { AnimatedBackground } from "@/components/shared/animated-background";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <AnimatedBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center neon-purple">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold gradient-text">THREATIQ</span>
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          <p className="text-sm text-text-secondary mt-2">{subtitle}</p>
        </div>

        <div className="glass-card rounded-2xl p-6 sm:p-8 neon-purple">{children}</div>

        {footer && <div className="text-center mt-6 text-sm text-text-secondary">{footer}</div>}
      </motion.div>
    </div>
  );
}
