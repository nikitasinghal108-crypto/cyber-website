"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Key, Shield, Clock, Lightbulb, Eye, EyeOff } from "lucide-react";
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { analyzePassword } from "@/lib/password-utils";

const strengthColors: Record<string, string> = {
  "Very Weak": "#EF4444",
  "Weak": "#F59E0B",
  "Fair": "#EAB308",
  "Strong": "#3B82F6",
  "Very Strong": "#10B981",
};

export default function PasswordLabPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  const radialData = [{ name: "Strength", value: analysis.score, fill: strengthColors[analysis.strength] }];

  return (
    <div>
      <PageHeader
        title="Password Lab"
        description="Analyze password strength with live entropy and crack-time estimates."
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Input Section */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Key className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Password Analyzer</h3>
              <p className="text-xs text-text-secondary">Enter a password to analyze</p>
            </div>
          </div>

          <div className="relative mb-6">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Type your password here..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 text-base pr-12"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Strength Meter */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Strength</span>
              <Badge
                variant={
                  analysis.strength === "Very Strong" || analysis.strength === "Strong" ? "success" :
                  analysis.strength === "Fair" ? "warning" : "destructive"
                }
              >
                {analysis.strength}
              </Badge>
            </div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: strengthColors[analysis.strength] }}
                initial={{ width: 0 }}
                animate={{ width: `${analysis.score}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-right text-xs text-text-secondary mt-1">{analysis.score}/100</p>
          </div>

          {/* Breakdown Chart */}
          {analysis.breakdown.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-3">Score Breakdown</h4>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={analysis.breakdown} layout="vertical">
                  <XAxis type="number" domain={[0, 50]} tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="label" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip contentStyle={{ background: "#0B1120", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#F8FAFC" }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {analysis.breakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlassCard>

        {/* Stats Panel */}
        <div className="space-y-4">
          <GlassCard className="flex flex-col items-center py-6">
            <ResponsiveContainer width="100%" height={160}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={radialData} startAngle={180} endAngle={0}>
                <RadialBar background={{ fill: "rgba(255,255,255,0.05)" }} dataKey="value" cornerRadius={8} />
              </RadialBarChart>
            </ResponsiveContainer>
            <p className="text-2xl font-bold -mt-8">{analysis.score}</p>
            <p className="text-xs text-text-secondary">Security Score</p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-electric" />
              <span className="text-sm font-semibold">Entropy</span>
            </div>
            <p className="text-2xl font-bold text-electric">{analysis.entropy} <span className="text-sm text-text-secondary">bits</span></p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-cyan" />
              <span className="text-sm font-semibold">Crack Time</span>
            </div>
            <p className="text-2xl font-bold text-cyan">{analysis.crackTime}</p>
            <p className="text-xs text-text-secondary mt-1">Estimated at 10B guesses/sec</p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold">Suggestions</span>
            </div>
            <ul className="space-y-2">
              {analysis.suggestions.map((s, i) => (
                <li key={i} className="text-xs text-text-secondary flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
