/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowRight, User } from 'lucide-react';
import { Navbar } from '@/src/components/Navbar';
import { HeroLanyardBadge } from '@/src/components/HeroLanyardBadge';
import { AboutSection, ExpertiseSection, ProjectsSection } from '@/src/components/SectionsTop';
import {
  AchievementsSection,
  ContactSection,
  ExperienceSection,
  Footer,
  GallerySection,
  SkillsSection,
} from '@/src/components/SectionsBottom';
import { Button } from '@/src/components/ui/button';
import { HERO_METRICS, PROFILE } from '@/src/data/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sb-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

        <main>
          {/* HERO SECTION 44 — Shadcn Studio Neutral Grid + Interactive Physics Educator Pass */}
          <section
            id="home"
            className="relative overflow-x-clip border-b border-border"
          >
            {/* Subtle architectural grid & soft cobalt radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 studio-grid-bg [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_35%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 studio-radial-fade"
            />

            <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-8 lg:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                {/* Left Column: Crisp Editorial Typography */}
                <div className="lg:col-span-7 py-4 lg:py-12 z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-muted-foreground"
                  >
                    <span>{PROFILE.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.location}</span>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
                  >
                    <span lang="hi" className="text-accent font-semibold">नमस्ते</span>
                    <span className="text-muted-foreground font-normal">, </span>
                    I am {PROFILE.name}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-3 text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-foreground [text-wrap:balance]"
                  >
                    Empowering Education{' '}
                    <span className="bg-gradient-to-r from-zinc-900 via-blue-700 to-blue-500 dark:from-white dark:via-blue-300 dark:to-blue-500 bg-clip-text text-transparent">
                      Through Technology
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5 text-base sm:text-lg font-medium text-foreground/90 tracking-tight"
                  >
                    {PROFILE.subtitle}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed"
                  >
                    I teach computer science, maintain modern ICT learning environments, and build accessible bilingual educational tools for students in Rajasthan.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 flex flex-wrap items-center gap-3.5"
                  >
                    <Button asChild size="lg">
                      <a href="#projects">
                        Explore My Work
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <a href="#about">
                        <User className="h-4 w-4" />
                        About Me
                      </a>
                    </Button>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.38 }}
                    className="mt-8 text-xs font-mono text-muted-foreground"
                  >
                    {PROFILE.name} · {PROFILE.district}
                  </motion.p>
                </div>

                {/* Right Column: Interactive Physics Hanging Lanyard Pass */}
                <div className="lg:col-span-5 flex items-start justify-center lg:justify-end">
                  <HeroLanyardBadge isDark={isDark} />
                </div>
              </div>
            </div>

            {/* Full-Width Key Metrics Strip */}
            <div className="relative border-t border-border bg-card/70 backdrop-blur-xs">
              <div className="mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.value} className="px-5 py-6 sm:px-7 sm:py-7">
                    <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-muted-foreground leading-snug">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <AboutSection />
          <ExpertiseSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <AchievementsSection />
          <GallerySection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
