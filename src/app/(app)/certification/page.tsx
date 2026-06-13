"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Download, Shield, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { formatDate } from "@/lib/utils";

export default function CertificationPage() {
  const certRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const profile = user!.profile;
  const { certificate } = profile;

  function handlePrint() {
    window.print();
  }

  if (!certificate.issued) {
    return (
      <div>
        <PageHeader
          title="Certification"
          description="Complete the threat assessment with 70%+ to earn your certificate."
        />
        <GlassCard className="text-center py-16 max-w-xl mx-auto neon-purple">
          <Award className="w-16 h-16 text-primary mx-auto mb-6 opacity-50" />
          <h2 className="text-xl font-bold mb-2">Certificate Not Yet Issued</h2>
          <p className="text-sm text-text-secondary mb-6">
            Score 70% or higher on the Threat Assessment to unlock your certificate.
          </p>
          <Link href="/threat-assessment">
            <Button>Take Assessment</Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const completionDate = certificate.completionDate
    ? formatDate(certificate.completionDate)
    : "—";

  return (
    <div>
      <PageHeader
        title="Certification"
        description="Your security training completion certificate."
        className="no-print"
      >
        <Button onClick={handlePrint} className="gap-2 no-print">
          <Download className="w-4 h-4" /> Print Certificate
        </Button>
      </PageHeader>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <div
          ref={certRef}
          className="relative overflow-hidden rounded-2xl border-2 border-primary/30 p-1"
          style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(59,130,246,0.1) 50%, rgba(6,182,212,0.1) 100%)" }}
        >
          <div className="bg-[#0B1120] rounded-xl p-8 sm:p-12 relative">
            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-primary/40 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-primary/40 rounded-br-lg" />

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4 neon-purple">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">THREATIQ</h1>
              <p className="text-sm text-text-secondary tracking-widest uppercase">Certificate of Completion</p>
            </div>

            <div className="text-center mb-8">
              <p className="text-text-secondary mb-4">This certifies that</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4 border-b border-white/8 pb-4 inline-block px-8">
                {profile.name}
              </h2>
              <p className="text-text-secondary max-w-md mx-auto">
                has successfully completed the THREATIQ Enterprise Security Training Program,
                demonstrating proficiency in cybersecurity awareness and threat mitigation.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 max-w-lg mx-auto">
              <div className="text-center p-4 rounded-lg bg-white/3">
                <p className="text-2xl font-bold text-primary">{certificate.score}%</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-1">Score</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/3">
                <p className="text-sm font-bold text-electric">{completionDate}</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-1">Completed</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/3">
                <p className="text-sm font-bold text-cyan">{certificate.id}</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-wider mt-1">Cert ID</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {["Phishing Defense", "Password Security", "Social Engineering", "Data Handling", "Device Security"].map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/8 pt-6">
              <div className="text-center">
                <div className="w-32 h-px bg-primary/40 mb-2" />
                <p className="text-xs text-text-secondary">Program Director</p>
              </div>
              <Award className="w-10 h-10 text-primary/40" />
              <div className="text-center">
                <div className="w-32 h-px bg-primary/40 mb-2" />
                <p className="text-xs text-text-secondary">THREATIQ Platform</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <GlassCard className="max-w-3xl mx-auto mt-6 no-print">
        <h3 className="text-sm font-semibold mb-4">Certificate Details</h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Employee</span>
            <span className="font-medium">{profile.name}</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Department</span>
            <span className="font-medium">{profile.department}</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Completion Date</span>
            <span className="font-medium">{completionDate}</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Certificate ID</span>
            <span className="font-medium font-mono">{certificate.id}</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Assessment Score</span>
            <span className="font-medium text-emerald-400">{certificate.score}%</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-white/3">
            <span className="text-text-secondary">Status</span>
            <Badge variant="success">Verified</Badge>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
