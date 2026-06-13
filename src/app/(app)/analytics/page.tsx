"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, AreaChart, Area,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { analyticsData } from "@/lib/data/dashboard";

const tooltipStyle = {
  background: "#0B1120",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 8,
  color: "#F8FAFC",
};

export default function AnalyticsPage() {
  const { departmentRisk, awarenessTrend, assessmentPerformance, trainingCompletion } = analyticsData;
  const avgRisk = Math.round(departmentRisk.reduce((s, d) => s + d.score, 0) / departmentRisk.length);

  return (
    <div>
      <PageHeader
        title="Security Analytics"
        description="Executive-level reporting and risk intelligence."
      >
        <Badge variant="success">Org Avg: {avgRisk}%</Badge>
      </PageHeader>

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        {/* Department Risk Scores */}
        <GlassCard>
          <h3 className="text-sm font-semibold mb-4">Department Risk Scores</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentRisk} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="department" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="score" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Threat Awareness Trends */}
        <GlassCard delay={0.05}>
          <h3 className="text-sm font-semibold mb-4">Threat Awareness Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={awarenessTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
              <Line type="monotone" dataKey="phishing" stroke="#8B5CF6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="social" stroke="#3B82F6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="password" stroke="#06B6D4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="device" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Assessment Performance */}
        <GlassCard delay={0.1}>
          <h3 className="text-sm font-semibold mb-4">Assessment Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={assessmentPerformance}>
              <defs>
                <linearGradient id="assessGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="quarter" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
              <Area type="monotone" dataKey="avgScore" stroke="#3B82F6" fill="url(#assessGrad)" strokeWidth={2} name="Avg Score" />
              <Area type="monotone" dataKey="completion" stroke="#06B6D4" fill="url(#compGrad)" strokeWidth={2} name="Completion %" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Training Completion Rate */}
        <GlassCard delay={0.15}>
          <h3 className="text-sm font-semibold mb-4">Training Completion Rate</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={trainingCompletion}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="module" tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="completed" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Completion %" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}
