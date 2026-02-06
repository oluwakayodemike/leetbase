"use client";

import { motion } from "framer-motion";
import {
  GitBranch,
  Youtube,
  BarChart3,
  FolderTree,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { clsx } from "clsx";

const features = [
  {
    title: "GitHub Sync",
    description:
      "Automatically sync your accepted solutions to a GitHub repository of your choice. Build your portfolio while you practice.",
    icon: GitBranch,
  },
  {
    title: "Video Solutions",
    description:
      "Stuck on a problem? Watch curated video walkthroughs directly within the LeetCode interface without switching tabs.",
    icon: Youtube,
  },
  {
    title: "Smart Organization",
    description:
      "Solutions are automatically organized by difficulty (Easy/Medium/Hard) or flat structure. Your choice.",
    icon: FolderTree,
  },
  {
    title: "Progress Tracking",
    description:
      "Visualize your progress with submission stats, streaks, and difficulty breakdowns locally.",
    icon: BarChart3,
  },
  {
    title: "Instant Setup",
    description:
      "Connect your GitHub account in seconds. No complex configuration or personal access tokens required.",
    icon: Zap,
  },
  {
    title: "Privacy First",
    description:
      "Your tokens and data are stored locally on your device. We respect your privacy and security.",
    icon: ShieldCheck,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-secondary/30 relative">
      <div className="container px-4 md:px-8 mx-auto max-w-screen-xl">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-baijamjuree text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Everything you need to master LeetCode
          </h2>
          <p className="text-muted-foreground text-lg">
            Focus on solving problems. We handle the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-baijamjuree font-bold text-xl mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
