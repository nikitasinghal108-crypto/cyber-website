"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User, Mail, Building2, Shield, Award, ClipboardCheck,
  Zap, LogOut, Save,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { ProgressRing } from "@/components/shared/progress-ring";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/auth-context";
import { formatDate } from "@/lib/utils";

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const router = useRouter();

  const profile = user!.profile;

  const [name, setName] = useState(profile.name);
  const [department, setDepartment] = useState(profile.department);
  const [role, setRole] = useState(profile.role);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    const result = updateProfile({ name, department, role });
    setSaving(false);

    if (result.success) setMessage("Profile updated successfully.");
    else setError(result.error || "Failed to update profile.");
  }

  function handleLogout() {
    logout();
    router.push("/sign-in");
  }

  const xpProgress = Math.round((profile.xp / profile.xpToNext) * 100);
  const assessmentPercent = profile.assessmentProgress.completed
    ? 100
    : Math.round(
        (profile.assessmentProgress.questionsAnswered /
          profile.assessmentProgress.totalQuestions) *
          100
      );

  return (
    <div>
      <PageHeader title="User Profile" description="Manage your account and track your security progress.">
        <Button variant="destructive" size="sm" onClick={handleLogout} className="gap-2">
          <LogOut className="w-4 h-4" /> Logout
        </Button>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-1 flex flex-col items-center py-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-electric flex items-center justify-center text-2xl font-bold text-white mb-4">
            {profile.avatar}
          </div>
          <h2 className="text-xl font-bold">{profile.name}</h2>
          <p className="text-sm text-text-secondary">{user!.email}</p>
          <Badge variant="secondary" className="mt-2">{profile.department}</Badge>

          <div className="mt-6">
            <ProgressRing
              value={xpProgress}
              size={110}
              label={`Level ${profile.level}`}
              color="#8B5CF6"
            />
          </div>
          <p className="text-xs text-text-secondary mt-3">
            {profile.xp.toLocaleString()} / {profile.xpToNext.toLocaleString()} XP
          </p>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <User className="w-4 h-4 text-primary" /> Edit Profile
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {message && (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
                {message}
              </div>
            )}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" value={role} onChange={(e) => setRole(e.target.value)} required />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <Input
                    id="email"
                    value={user!.email}
                    disabled
                    className="pl-10 opacity-60"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="gap-2" disabled={saving}>
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </GlassCard>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Security Score</span>
          </div>
          <p className="text-3xl font-bold">{profile.securityScore}%</p>
          <p className="text-xs text-text-secondary mt-1">Readiness rating</p>
        </GlassCard>

        <GlassCard delay={0.05}>
          <div className="flex items-center gap-2 mb-3">
            <ClipboardCheck className="w-4 h-4 text-electric" />
            <span className="text-sm font-semibold">Assessment</span>
          </div>
          <p className="text-3xl font-bold">
            {profile.assessmentProgress.score !== null
              ? `${profile.assessmentProgress.score}%`
              : "—"}
          </p>
          <Progress value={assessmentPercent} className="mt-2" />
          <p className="text-xs text-text-secondary mt-1">
            {profile.assessmentProgress.completed ? "Completed" : "Not completed"}
          </p>
        </GlassCard>

        <GlassCard delay={0.1}>
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-cyan" />
            <span className="text-sm font-semibold">Certificate</span>
          </div>
          {profile.certificate.issued ? (
            <>
              <p className="text-sm font-mono font-bold text-cyan">{profile.certificate.id}</p>
              <Badge variant="success" className="mt-2">Issued</Badge>
            </>
          ) : (
            <>
              <p className="text-sm text-text-secondary">Not yet issued</p>
              <Badge variant="secondary" className="mt-2">Pending</Badge>
            </>
          )}
        </GlassCard>

        <GlassCard delay={0.15}>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold">XP Level</span>
          </div>
          <p className="text-3xl font-bold">Level {profile.level}</p>
          <p className="text-xs text-text-secondary mt-1">
            {profile.xp.toLocaleString()} XP earned
          </p>
        </GlassCard>
      </div>

      {profile.certificate.issued && (
        <GlassCard className="mt-4">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" /> Certificate Details
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="p-3 rounded-lg bg-white/3">
              <p className="text-text-secondary">Certificate ID</p>
              <p className="font-mono font-medium mt-1">{profile.certificate.id}</p>
            </div>
            <div className="p-3 rounded-lg bg-white/3">
              <p className="text-text-secondary">Score</p>
              <p className="font-medium text-emerald-400 mt-1">{profile.certificate.score}%</p>
            </div>
            <div className="p-3 rounded-lg bg-white/3">
              <p className="text-text-secondary">Issued</p>
              <p className="font-medium mt-1">
                {profile.certificate.completionDate
                  ? formatDate(profile.certificate.completionDate)
                  : "—"}
              </p>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
