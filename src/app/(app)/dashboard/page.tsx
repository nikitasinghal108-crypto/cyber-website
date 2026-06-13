"use client";

import { motion } from "framer-motion";
import {
  Shield, Target, TrendingUp, Flame, Calendar,
  Trophy, BookOpen, ArrowUpRight,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { ProgressRing } from "@/components/shared/progress-ring";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { upcomingAssessments } from "@/lib/data/dashboard";
import { useAuth } from "@/contexts/auth-context";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function DashboardPage() {
  const { user } = useAuth();
  const stats = user!.profile.stats;
  const readinessScore = user!.profile.securityScore;
  const weeklyData = stats.weeklyActivity.map((val, i) => ({ day: days[i], minutes: val }));
  const earnedAchievements = user!.profile.achievements
    .filter((item) => item.earned)
    .slice(0, 3)
    .map((item) => ({ id: item.id, title: item.title, date: "Earned", icon: item.icon }));

  return (
    <div>
      <PageHeader
        title="Security Dashboard"
        description="Your training progress and risk overview."
      />

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Readiness Score */}
        <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center py-8">
          <ProgressRing value={readinessScore} label="Readiness" color="#8B5CF6" />
          <p className="text-xs text-text-secondary mt-3 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {readinessScore > 0 ? "Updated from assessment" : "Complete assessment to score"}
          </p>
        </GlassCard>

        {/* Threats Mastered */}
        <GlassCard delay={0.05}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-electric/15 flex items-center justify-center">
              <Target className="w-5 h-5 text-electric" />
            </div>
            <Badge variant="secondary">Level {user!.profile.level}</Badge>
          </div>
          <p className="text-3xl font-bold">{stats.threatsMastered}<span className="text-lg text-text-secondary">/{stats.totalThreats}</span></p>
          <p className="text-sm text-text-secondary mt-1">Threats Mastered</p>
        </GlassCard>

        {/* Learning Progress */}
        <GlassCard delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-cyan/15 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-cyan" />
            </div>
          </div>
          <p className="text-3xl font-bold">{stats.learningProgress}%</p>
          <p className="text-sm text-text-secondary mt-1">Learning Progress</p>
          <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan to-electric rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${stats.learningProgress}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </GlassCard>

        {/* Security Streak */}
        <GlassCard delay={0.15}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 flex items-center justify-center">
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <p className="text-3xl font-bold">{stats.securityStreak}</p>
          <p className="text-sm text-text-secondary mt-1">Day Security Streak</p>
          <p className="text-xs text-amber-400 mt-2">
            {stats.securityStreak > 0 ? "Keep it going!" : "Start your streak today"}
          </p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Weekly Activity */}
        <GlassCard className="lg:col-span-2" delay={0.2}>
          <h3 className="text-sm font-semibold mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#0B1120", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#F8FAFC" }}
              />
              <Bar dataKey="minutes" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Upcoming Assessments */}
        <GlassCard delay={0.25}>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold">Upcoming</h3>
          </div>
          <div className="space-y-3">
            {upcomingAssessments.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-white/3 hover:bg-white/5 transition-colors">
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-text-secondary">{item.date}</p>
                </div>
                <Badge variant="secondary">{item.type}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Risk Trend */}
        <GlassCard delay={0.3}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Risk Trend</h3>
            <Badge variant={readinessScore >= 70 ? "success" : "secondary"}>
              {readinessScore >= 70 ? "Improving" : "In Progress"}
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={stats.riskTrend}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={{ background: "#0B1120", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#F8FAFC" }} />
              <Area type="monotone" dataKey="score" stroke="#8B5CF6" fill="url(#riskGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Recent Achievements */}
        <GlassCard delay={0.35}>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold">Recent Achievements</h3>
          </div>
          <div className="space-y-3">
            {earnedAchievements.length > 0 ? earnedAchievements.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/15 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-text-secondary">{item.date}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-secondary" />
              </div>
            )) : (
              <p className="text-sm text-text-secondary text-center py-4">
                Complete training modules to earn achievements.
              </p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
