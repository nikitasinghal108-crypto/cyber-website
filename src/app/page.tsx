"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield, Zap, Target, BarChart3, Users, Award,
  ArrowRight, CheckCircle2, Mail, Key, Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LandingNav } from "@/components/layout/landing-nav";
import { AnimatedBackground } from "@/components/shared/animated-background";
import { GlassCard } from "@/components/shared/glass-card";
import { companyLogos } from "@/lib/data/dashboard";

const features = [
  { icon: Mail, title: "Phishing Simulations", desc: "Realistic inbox training with instant feedback." },
  { icon: Key, title: "Password Lab", desc: "Live strength analysis and entropy scoring." },
  { icon: Users, title: "Social Engineering", desc: "Scenario-based decision training." },
  { icon: Brain, title: "Threat Library", desc: "Visual learning across 8 threat categories." },
  { icon: Target, title: "Adaptive Assessments", desc: "20-question readiness evaluations." },
  { icon: BarChart3, title: "Executive Analytics", desc: "Department risk scores and trends." },
];

const showcaseItems = [
  { label: "Security Readiness", value: "87%", color: "#8B5CF6" },
  { label: "Threats Mastered", value: "24/32", color: "#3B82F6" },
  { label: "Active Learners", value: "2,400+", color: "#06B6D4" },
  { label: "Avg. Score", value: "91%", color: "#10B981" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <LandingNav />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-8">
              <Shield className="w-4 h-4" />
              Transform Employees Into Human Firewalls
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Security Training{" "}
              <span className="gradient-text">Employees Actually Enjoy</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10">
              Interactive simulations, attack scenarios, assessments, and risk analytics.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="gap-2">
                  Start Training <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button variant="secondary" size="lg">Sign In</Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="glass-card rounded-2xl p-1 neon-purple max-w-4xl mx-auto">
              <div className="bg-background-secondary rounded-xl p-6 sm:p-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {showcaseItems.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="text-center p-4 rounded-lg bg-white/3"
                    >
                      <p className="text-2xl sm:text-3xl font-bold" style={{ color: item.color }}>{item.value}</p>
                      <p className="text-xs text-text-secondary mt-1">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 h-32 rounded-lg bg-gradient-to-r from-primary/10 via-electric/10 to-cyan/10 flex items-center justify-center">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full border-4 border-primary flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">87%</span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-text-primary">Security Readiness Score</p>
                      <p className="text-xs text-emerald-400">↑ 12% from last quarter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="py-16 px-6 border-y border-white/8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm text-text-secondary mb-8">Trusted by security-forward organizations</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {companyLogos.map((name) => (
              <span key={name} className="text-text-secondary/40 font-semibold text-lg hover:text-text-secondary/60 transition-colors">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Complete Security Training Suite</h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Everything your team needs to become the last line of defense.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <GlassCard key={feature.title} delay={i * 0.1}>
                  <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary">{feature.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="showcase" className="py-24 px-6 bg-background-secondary/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for Enterprise Security Teams</h2>
            <p className="text-text-secondary">Gamified learning meets executive-grade analytics.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-semibold">Gamified Learning</h3>
              </div>
              <ul className="space-y-3">
                {["XP system with levels and streaks", "Achievement badges and certifications", "Interactive threat simulations", "Real-time scoring and feedback"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
            <GlassCard delay={0.1}>
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-5 h-5 text-electric" />
                <h3 className="text-lg font-semibold">Executive Dashboard</h3>
              </div>
              <ul className="space-y-3">
                {["Department risk score tracking", "Training completion analytics", "Threat awareness trend reports", "Assessment performance metrics"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <GlassCard className="p-12 neon-purple">
            <Award className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Ready to Build Your Human Firewall?</h2>
            <p className="text-text-secondary mb-8">
              Join thousands of employees strengthening their security posture.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="gap-2">
                Launch Dashboard <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </GlassCard>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/8 text-center text-sm text-text-secondary">
        <p>© 2026 THREATIQ. Enterprise Cybersecurity Training Platform.</p>
      </footer>
    </div>
  );
}
