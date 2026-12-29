import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  Phone,
  School,
  Send,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  EXPERIENCE_LIST,
  GALLERY_ITEMS,
  PROFILE,
  SKILL_GROUPS,
} from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionsTop';
import { PortfolioImage } from '@/src/components/PortfolioImage';
import { Button } from '@/src/components/ui/button';
import { Input, Textarea } from '@/src/components/ui/textarea';
import { Dialog, DialogContent, DialogTitle } from '@/src/components/ui/dialog';
import { cn } from '@/src/lib/utils';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-border bg-secondary/35 dark:bg-secondary/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Practical proficiency across teaching and systems"
          description="Grounded in everyday classroom instruction, school lab administration, and building dependable digital tools."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-foreground tracking-tight">
                {group.category}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{group.subtitle}</p>

              <div className="mt-6 space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-sm gap-4">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-xs font-mono text-muted-foreground shrink-0">
                        {skill.level}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.fill / 100 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full rounded-full bg-foreground/80 dark:bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Experience"
              title="Dedicated to public education and ICT growth"
              description="Progressive classroom instruction, lab coordination, and community digital literacy work across Rajasthan."
            />
          </div>

          <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
            {EXPERIENCE_LIST.map((item) => (
              <motion.div
                key={`${item.period}-${item.role}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8"
              >
                <div className="sm:col-span-4">
                  <div className="text-xs font-mono tabular-nums text-accent font-medium">
                    {item.period}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-foreground">
                    {item.organization}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{item.location}</div>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="text-lg font-semibold text-foreground tracking-tight">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-border shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-t border-border bg-secondary/35 dark:bg-secondary/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones in teaching and school technology"
          description="Steady, measurable contributions toward reliable labs, student readiness, and peer educator support."
        />

        <div className="mt-12 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden">
          {ACHIEVEMENTS_LIST.map((item) => (
            <motion.div
              key={`${item.year}-${item.title}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 p-6 sm:p-7 hover:bg-secondary/40 transition-colors"
            >
              <div className="md:col-span-2 text-sm font-mono tabular-nums text-accent font-medium">
                {item.year}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold text-foreground tracking-tight">
                  {item.title}
                </h3>
                <div className="mt-1 text-xs text-muted-foreground">{item.issuer}</div>
              </div>
              <p className="md:col-span-6 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, goPrev, goNext]);

  const currentItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="border-t border-border py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside the lab and learning spaces"
          description="Snapshots capturing practical sessions, smart classroom preparation, hardware benches, and digital curriculum design."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                'group relative overflow-hidden rounded-xl border border-border bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer',
                item.span
              )}
            >
              <PortfolioImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className={cn(
                  'w-full',
                  item.span ? 'aspect-[16/9] md:h-72' : 'aspect-[4/3] md:h-72'
                )}
                imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="text-[11px] font-mono tabular-nums text-zinc-300">
                  {item.category} · {item.year}
                </div>
                <div className="mt-1 text-base font-semibold leading-snug">{item.title}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => !open && setSelectedIndex(null)}
      >
        <DialogContent
          hideClose
          className="max-w-4xl border-border bg-card p-0 overflow-hidden gap-0"
        >
          <DialogTitle className="sr-only">
            {currentItem ? currentItem.title : 'Gallery preview'}
          </DialogTitle>
          {currentItem && (
            <div className="relative flex flex-col">
              <div className="relative bg-zinc-950">
                <PortfolioImage
                  src={currentItem.image}
                  alt={currentItem.imageAlt}
                  fallbackTitle={currentItem.title}
                  className="aspect-[16/10] w-full bg-zinc-950"
                  imgClassName="object-contain"
                />

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-950/75 text-white border border-white/15 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-950/75 text-white border border-white/15 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-950/75 text-white border border-white/15 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-t border-border">
                <div>
                  <div className="text-xs font-mono tabular-nums text-muted-foreground">
                    {currentItem.category} · {currentItem.location} · {currentItem.year}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">
                    {currentItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {currentItem.caption}
                  </p>
                </div>
                <div className="text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                  {(selectedIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section
      id="contact"
      className="border-t border-border bg-secondary/35 dark:bg-secondary/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Let's connect on education and technology"
              description="Available for academic collaboration, digital literacy workshops, bilingual resource sharing, and educational technology discussions."
            />

            <div className="mt-10 space-y-6 border-t border-border pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="h-4 w-4 text-accent mt-1 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="mt-0.5 flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-foreground hover:text-accent transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-4 w-4 text-accent mt-1 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-muted-foreground">Mobile</div>
                  <div className="mt-0.5 flex items-center gap-2 flex-wrap">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-medium text-foreground hover:text-accent transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy mobile number"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <School className="h-4 w-4 text-accent mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-muted-foreground">Organization</div>
                  <div className="mt-0.5 font-medium text-foreground">{PROFILE.organization}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-4 w-4 text-accent mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="mt-0.5 font-medium text-foreground">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">
                    Message drafted for {PROFILE.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your inquiry has been validated. You can also open it directly in your email client below.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Button asChild>
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          subject || `Portfolio Inquiry from ${name}`
                        )}&body=${encodeURIComponent(
                          `${message}\n\n— ${name} (${email})`
                        )}`}
                      >
                        <Mail className="h-4 w-4" />
                        Open in Email App
                      </a>
                    </Button>
                    <Button variant="outline" onClick={handleReset}>
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                        Full Name
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                        Email Address
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-sm font-medium text-foreground">
                      Subject
                    </label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      placeholder="Collaboration, workshop, or inquiry"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Write your message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-muted-foreground">
                      Messages route directly to {PROFILE.email}
                    </span>
                    <Button type="submit" size="lg">
                      <Send className="h-4 w-4" />
                      Send Message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-bold tracking-tight text-foreground">
              {PROFILE.name}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              {PROFILE.title} · {PROFILE.organization} · {PROFILE.location}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href={PROFILE.phoneHref} className="hover:text-foreground transition-colors tabular-nums">
              {PROFILE.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-foreground transition-colors">
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
