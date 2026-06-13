"use client";

import { motion } from "framer-motion";
import {
  Trophy, Flame, Star, Zap, Crown, Brain, Footprints,
  Fish, Key, Shield, Mail, ClipboardCheck, Calendar, Compass, Award, Users,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/shared/progress-ring";
import { useAuth } from "@/contexts/auth-context";

const iconMap: Record<string, React.ElementType> = {
  Footprints, Fish, Key, Shield, Flame, Brain, Trophy, Crown,
  Zap, Mail, ClipboardCheck, Calendar, Compass, Award, Users,
};

const rarityColors: Record<string, string> = {
  common: "#94A3B8",
  rare: "#3B82F6",
  epic: "#8B5CF6",
  legendary: "#F59E0B",
};

export default function ChallengeHubPage() {
  const { user } = useAuth();
  const profile = user!.profile;
  const { badges, achievements } = profile;

  const earnedBadges = badges.filter((b) => b.earned).length;
  const earnedAchievements = achievements.filter((a) => a.earned).length;
  const totalXp = achievements.filter((a) => a.earned).reduce((sum, a) => sum + a.xp, 0);

  return (
    <div>
      <PageHeader
        title="Security Challenge Hub"
        description="Track your progress, badges, and achievements."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <GlassCard className="flex flex-col items-center py-6">
          <ProgressRing
            value={Math.round((profile.xp / profile.xpToNext) * 100)}
            size={100}
            label={`Level ${profile.level}`}
            color="#8B5CF6"
          />
        </GlassCard>

        <GlassCard delay={0.05}>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-semibold">Total XP</span>
          </div>
          <p className="text-3xl font-bold">{totalXp.toLocaleString()}</p>
          <p className="text-xs text-text-secondary mt-1">
            {profile.xpToNext - profile.xp} XP to Level {profile.level + 1}
          </p>
        </GlassCard>

        <GlassCard delay={0.1}>
          <div className="flex items-center gap-2 mb-3">
            <Flame className="w-5 h-5 text-orange-400" />
            <span className="text-sm font-semibold">Streak</span>
          </div>
          <p className="text-3xl font-bold">
            {profile.stats.securityStreak}{" "}
            <span className="text-lg text-text-secondary">days</span>
          </p>
          <p className="text-xs text-text-secondary mt-1">Complete daily training</p>
        </GlassCard>

        <GlassCard delay={0.15}>
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold">Earned</span>
          </div>
          <p className="text-3xl font-bold">{earnedBadges + earnedAchievements}</p>
          <p className="text-xs text-text-secondary mt-1">
            {earnedBadges} badges · {earnedAchievements} achievements
          </p>
        </GlassCard>
      </div>

      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Star className="w-5 h-5 text-amber-400" /> Badges
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {badges.map((badge, i) => {
          const Icon = iconMap[badge.icon] || Star;
          return (
            <GlassCard key={badge.id} delay={i * 0.05} className={!badge.earned ? "opacity-50" : ""}>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${rarityColors[badge.rarity]}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: rarityColors[badge.rarity] }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{badge.name}</h3>
                  <Badge
                    variant="secondary"
                    className="text-[10px]"
                    style={{ color: rarityColors[badge.rarity] }}
                  >
                    {badge.rarity}
                  </Badge>
                </div>
              </div>
              <p className="text-xs text-text-secondary">{badge.description}</p>
              {badge.earned && badge.earnedDate && (
                <p className="text-[10px] text-emerald-400 mt-2">Earned {badge.earnedDate}</p>
              )}
              {!badge.earned && (
                <p className="text-[10px] text-text-secondary/50 mt-2">Locked</p>
              )}
            </GlassCard>
          );
        })}
      </div>

      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Crown className="w-5 h-5 text-primary" /> Achievements
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {achievements.map((achievement, i) => {
          const Icon = iconMap[achievement.icon] || Trophy;
          return (
            <GlassCard key={achievement.id} delay={i * 0.05} className={!achievement.earned ? "opacity-50" : ""}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  achievement.earned ? "bg-primary/15" : "bg-white/5"
                }`}>
                  <Icon className={`w-6 h-6 ${achievement.earned ? "text-primary" : "text-text-secondary"}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">{achievement.title}</h3>
                    <Badge variant={achievement.earned ? "success" : "secondary"}>+{achievement.xp} XP</Badge>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">{achievement.description}</p>
                </div>
                {achievement.earned && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <Star className="w-3 h-3 text-emerald-400" />
                  </motion.div>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
