"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/8">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center neon-purple">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <span className="text-lg font-bold gradient-text">THREATIQ</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Features</Link>
          <Link href="#showcase" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Product</Link>
          <Link href="#companies" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Customers</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/sign-in">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/8"
          >
            <div className="px-6 py-4 space-y-3">
              <Link href="#features" className="block text-sm text-text-secondary" onClick={() => setMobileOpen(false)}>Features</Link>
              <Link href="#showcase" className="block text-sm text-text-secondary" onClick={() => setMobileOpen(false)}>Product</Link>
              <Link href="/sign-up" className="block" onClick={() => setMobileOpen(false)}>
                <Button className="w-full">Get Started</Button>
              </Link>
              <Link href="/sign-in" className="block" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full">Sign In</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
