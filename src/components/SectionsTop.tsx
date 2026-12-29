import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  ASSETS,
  CORE_VALUES,
  EXPERTISE_LIST,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '@/src/data/portfolio';
import { Tabs, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { PortfolioImage } from '@/src/components/PortfolioImage';

const PROJECT_CATEGORIES = ['All', 'EdTech Tools', 'School Systems', 'Curriculum'] as const;

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div {...fadeUp} className="max-w-2xl">
      <div className="text-xs font-mono tracking-wide text-accent">{eyebrow}</div>
      <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-foreground [text-wrap:balance]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base text-muted-foreground leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <motion.div {...fadeUp} className="lg:col-span-5 flex flex-col">
            <PortfolioImage
              src={ASSETS.classroomLab}
              alt="Computer laboratory at Govt. Senior Secondary School, Fuleta"
              fallbackTitle="GSSS Fuleta Computer Lab"
              className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl border border-border"
            />
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-mono tracking-wide text-accent">About Me</div>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-foreground [text-wrap:balance]">
              Bringing practical computer literacy to every classroom
            </h2>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              I am <strong className="font-semibold text-foreground">{PROFILE.name}</strong>, serving as a Computer Instructor at{' '}
              <strong className="font-semibold text-foreground">{PROFILE.organization}</strong> in {PROFILE.location}. My work sits at the intersection of hands-on classroom teaching, dependable school ICT systems, and thoughtful digital toolmaking.
            </p>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              In rural and semi-urban schools, technology creates real opportunity when lessons are clear, bilingual, and grounded in daily practice. From preparing senior secondary students for programming exams to helping fellow teachers adopt smart classroom workflows, I focus on building simple solutions that genuinely last.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8">
              {CORE_VALUES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="border-t border-border bg-secondary/35 dark:bg-secondary/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Expertise"
          title="Areas of teaching and ICT focus"
          description="Combining disciplined curriculum delivery with practical laboratory administration and lightweight web engineering."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border rounded-xl overflow-hidden bg-card">
          {EXPERTISE_LIST.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group border-r border-b border-border p-7 sm:p-8 transition-colors duration-200 hover:bg-secondary/40 flex flex-col"
            >
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-muted-foreground">
                <span>{item.index}</span>
                <span className="truncate ml-3">{item.focus}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground tracking-tight group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="border-t border-border py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="My Projects"
            title="Tools, portals, and classroom initiatives"
            description="Selected resources and utilities created to make learning clearer and school ICT management smoother."
          />

          <Tabs
            value={selectedCategory}
            onValueChange={setSelectedCategory}
            className="shrink-0"
          >
            <TabsList aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${project.title}`}
              className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-colors duration-200 hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <PortfolioImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="aspect-[16/10] border-b border-border"
                imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono tabular-nums">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {project.summary}
                </p>

                <div className="mt-auto pt-6">
                  <div className="pt-4 flex items-center justify-between border-t border-border/70">
                    <span className="text-xs text-muted-foreground truncate pr-3">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground group-hover:text-accent transition-colors whitespace-nowrap shrink-0">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!activeProject} onOpenChange={(open) => !open && setActiveProject(null)}>
        <DialogContent className="sm:max-w-2xl">
          {activeProject && (
            <>
              <DialogHeader>
                <div className="text-xs font-mono tabular-nums text-muted-foreground">
                  {activeProject.category} · {activeProject.year}
                </div>
                <DialogTitle className="mt-1">{activeProject.title}</DialogTitle>
                <DialogDescription>{activeProject.summary}</DialogDescription>
              </DialogHeader>

              <PortfolioImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="aspect-[16/9] rounded-lg border border-border"
              />

              <div className="space-y-4 text-sm">
                <p className="text-muted-foreground leading-relaxed">
                  {activeProject.description}
                </p>

                <div>
                  <h4 className="font-semibold text-foreground">Key Outcomes</h4>
                  <ul className="mt-2.5 space-y-2">
                    {activeProject.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Tools:</span>{' '}
                    {activeProject.technologies.join(' · ')}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveProject(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
