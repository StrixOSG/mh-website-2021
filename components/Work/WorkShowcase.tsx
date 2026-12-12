'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { RiGithubFill, RiLinkedinFill } from 'react-icons/ri';
import {
  ALL_SHOWCASE_IMAGES,
  MEMORYKPR_IMAGES,
  MLC_IMAGES,
} from './work-data';
import { CanvasFrame, DesktopFrame, MobileFrame } from './DeviceFrame';
import FunHeadlineWord from './FunHeadlineWord';
import HeroPreviewDeck from './HeroPreviewDeck';
import InteractivePlayground from './InteractivePlayground';
import Lightbox from './Lightbox';
import PeekingOwlLink from './PeekingOwlLink';
import {
  ParallaxPhoneStrip,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from './ScrollReveal';

const emptySubscribe = () => () => {};

const NAV_SECTIONS = [
  { id: 'memorykpr', label: 'memoryKPR' },
  { id: 'mylifecatcher', label: 'MyLifeCatcher' },
  { id: 'process', label: 'Process' },
  { id: 'background', label: 'Background' },
] as const;

type SectionId = (typeof NAV_SECTIONS)[number]['id'];

function getClassicHref(): string {
  if (typeof window === 'undefined') return '/';
  if (
    window.location.hostname.startsWith('work.') ||
    window.location.hostname.startsWith('design.')
  ) {
    const rootDomain = window.location.hostname.replace(/^(work|design)\./, '');
    return `${window.location.protocol}//${rootDomain}${window.location.port ? `:${window.location.port}` : ''}/`;
  }
  return '/';
}

export default function WorkShowcase() {
  const [activeImageId, setActiveImageId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const classicHref = useSyncExternalStore(emptySubscribe, getClassicHref, () => '/');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem('mh-work-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark = stored === 'dark' || (!stored && prefersDark);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    } catch {
      return;
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('background');
        return;
      }

      const triggerY = 140;
      let current: SectionId | null = null;
      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('mh-work-theme', nextDark ? 'dark' : 'light');
    } catch {
      return;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 dark:bg-[#0A0A0B] dark:text-neutral-100 transition-colors duration-200">
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-[#FAFAFA]/85 dark:bg-[#0A0A0B]/85 backdrop-blur-md">
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: '0% 50%',
          }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500/80 dark:bg-emerald-400/80"
        />
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
          >
            <span>Matthew Hamilton</span>
            <span className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] font-normal text-neutral-500 dark:text-neutral-400">
              /work
            </span>
          </a>

          <nav
            aria-label="Work sections"
            className="hidden md:flex items-center gap-1 text-xs font-medium"
          >
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveSection(section.id)}
                  className={`relative rounded-full px-3 py-1.5 transition-colors ${
                    isActive
                      ? 'text-neutral-950 dark:text-white'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-section"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-neutral-200/80 dark:bg-white/10"
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={classicHref}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-950 dark:hover:text-white"
            >
              <span>Original Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-950 dark:hover:text-white"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="block h-4 w-4 dark:hidden" />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[340px] w-full max-w-4xl rounded-full opacity-45 dark:opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 65% 35%, rgba(16, 185, 129, 0.16), transparent 65%)',
            }}
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1 text-xs text-neutral-600 dark:text-neutral-300 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="font-mono text-[11px]">
                  Regina, SK · Remote Canada · Full-Stack Developer &amp; UI/UX Designer
                </span>
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-neutral-950 dark:text-white leading-[1.09]">
                Designing and building{' '}
                <FunHeadlineWord>fun &amp; engaging software</FunHeadlineWord>{' '}
                from first idea to production.
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                I&apos;m a full-stack developer and designer with 6+ years of experience shipping
                web and mobile products end-to-end. I care equally about how software looks, how it
                feels to use, and how cleanly it&apos;s built under the hood.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#memorykpr"
                  onClick={() => setActiveSection('memorykpr')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 dark:bg-white px-4 py-2.5 text-sm font-medium text-white dark:text-neutral-950 transition-opacity hover:opacity-90"
                >
                  <span>Explore Work</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="https://app.mylifecatcher.com/s/4at9Ux3g25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
                >
                  <span>Live MyLifeCatcher Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://app.memorykpr.com/kpr/a7c2954e-adad-4165-8f42-64c65f97b01e/story/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
                >
                  <span>memoryKPR Live Album</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="flex items-center gap-2 sm:ml-1">
                  <a
                    href="https://github.com/StrixOSG"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <RiGithubFill className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/matthew-hamilton-aa3271108"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <RiLinkedinFill className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href="mailto:matthewhyqr@gmail.com"
                    aria-label="Email Matthew Hamilton"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroPreviewDeck onInspect={setActiveImageId} />
            </div>
          </div>

          <dl className="relative mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 pt-8 border-t border-neutral-200/70 dark:border-neutral-800/70">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Experience
              </dt>
              <dd className="mt-1 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                6+ Years Shipping
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Production Reach
              </dt>
              <dd className="mt-1 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                10,000+ Users
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Core Stack
              </dt>
              <dd className="mt-1 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                TS, React, Next.js, Tailwind, Angular, Node
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Education
              </dt>
              <dd className="mt-1 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                B.Sc. CS + Creative Tech Minor
              </dd>
            </div>
          </dl>
        </section>

        <section
          id="memorykpr"
          className="scroll-mt-20 py-16 sm:py-24 border-b border-neutral-200/80 dark:border-neutral-800/80"
        >
          <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                01 / Work · Aug 2020 to Present
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                memoryKPR
              </h2>
              <p className="mt-1 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                Lead Full Stack Developer · Digital Storytelling &amp; Event Photo-Sharing Platform
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://app.memorykpr.com/kpr/a7c2954e-adad-4165-8f42-64c65f97b01e/story/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-neutral-950 dark:bg-white px-3 py-1.5 text-xs font-medium text-white dark:text-neutral-950 transition-opacity hover:opacity-90"
              >
                <span>Live Story Album</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://memorykpr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                <span>memorykpr.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://memorykpr.com/photo-contest-software/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                <span>Photo Contests</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {['TypeScript', 'Tailwind CSS', 'Angular', 'NestJS', 'Node.js', 'PostgreSQL', 'AWS'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:text-neutral-400"
                >
                  {tag}
                </span>
              )
            )}
          </div>
          </ScrollReveal>

          <StaggerGroup className="mt-8 grid gap-4 md:grid-cols-3">
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                What It Is
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                memoryKPR helps event teams, communities, and individuals collect photos, videos,
                and stories through QR codes and share links with no app download required.
                Submissions flow straight into Story Albums, live slideshows, and photo contests.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Design &amp; UI
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                Over six years I have shaped interfaces across the whole platform, adapting a
                Tailwind UI kit into a custom reusable Angular component library and building
                multi-step setup flows, responsive albums, and product landing pages. The screens
                below are a few recent examples.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Engineering
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                Lead developer across the Angular web app and NestJS, PostgreSQL, and AWS backend
                serving 10,000+ users, covering live uploads, automated rights management,
                integrations, and interactive tools like the reel builder.
              </p>
            </StaggerItem>
          </StaggerGroup>

          <div className="mt-10 space-y-12">
            <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/90 bg-neutral-100/60 dark:bg-neutral-900/40 p-5 sm:p-8">
              <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Responsive Design · Desktop &amp; Mobile
                  </span>
                  <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                    Creator View on Desktop, Guest View on Mobile
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  Same album: Juniper &amp; Ferris (501 memories)
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-12 items-start">
                <DesktopFrame
                  image={MEMORYKPR_IMAGES.ownerDesktop}
                  onInspect={setActiveImageId}
                  priority
                  className="lg:col-span-8"
                  compactCaption
                />
                <div className="lg:col-span-4 flex justify-center">
                  <MobileFrame
                    image={MEMORYKPR_IMAGES.guestMobile}
                    onInspect={setActiveImageId}
                    priority
                  />
                </div>
              </div>
            </div>

            <DesktopFrame
              image={MEMORYKPR_IMAGES.reels}
              onInspect={setActiveImageId}
            />

            <div className="grid gap-8 lg:grid-cols-2 items-start">
              <DesktopFrame
                image={MEMORYKPR_IMAGES.designSettings}
                onInspect={setActiveImageId}
                compactCaption
              />
              <DesktopFrame
                image={MEMORYKPR_IMAGES.photoContestMarketing}
                onInspect={setActiveImageId}
                compactCaption
              />
            </div>
          </div>
        </section>

        <section
          id="mylifecatcher"
          className="scroll-mt-20 py-16 sm:py-24 border-b border-neutral-200/80 dark:border-neutral-800/80"
        >
          <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                02 / Work · Dec 2024 to Present
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                MyLifeCatcher
              </h2>
              <p className="mt-1 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                CTO &amp; Full Stack Developer · Family Organization App for Web, iOS &amp; Android
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://app.mylifecatcher.com/s/4at9Ux3g25"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-neutral-950 dark:bg-white px-3 py-1.5 text-xs font-medium text-white dark:text-neutral-950 transition-opacity hover:opacity-90"
              >
                <span>Live Shared View</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://mylifecatcher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                <span>mylifecatcher.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {[
              'Next.js',
              'React',
              'TypeScript',
              'Tailwind CSS',
              'Capacitor (iOS/Android)',
              'Supabase',
              'Vercel',
              'AWS',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>
          </ScrollReveal>

          <StaggerGroup className="mt-8 grid gap-4 md:grid-cols-3">
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                What It Is
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                MyLifeCatcher helps busy households cut through daily chaos by bringing saved
                recipes, weekly meal plans, real-time shared grocery lists, and notes into one
                place, supported by built-in assistants Margot and Liam.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Design &amp; UI
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                Directed a warm, approachable look pairing Instrument Serif accents with clean
                Geist body text, a pastel color palette checked for readable contrast, and clear
                mobile layouts for dense recipe and meal-plan info.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Engineering
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                Built and shipped the web, iOS, and Android apps with Next.js, Tailwind CSS,
                Capacitor, and Supabase, including recipe importing from anywhere, live ingredient
                scaling, subscription billing, and push notifications.
              </p>
            </StaggerItem>
          </StaggerGroup>

          <div className="mt-10 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/90 bg-neutral-100/60 dark:bg-neutral-900/40 px-5 py-8 sm:px-8 sm:py-12 overflow-hidden">
            <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Shipped Mobile Screens · iOS &amp; Android
                </span>
                <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                  Home Dashboard, Recipe Detail &amp; Weekly Meal Plan
                </h3>
              </div>
              <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                Click any screen to view full size
              </span>
            </div>

            <ParallaxPhoneStrip
              left={<MobileFrame image={MLC_IMAGES.dashboard} onInspect={setActiveImageId} />}
              center={<MobileFrame image={MLC_IMAGES.recipeDetail} onInspect={setActiveImageId} />}
              right={<MobileFrame image={MLC_IMAGES.mealPlanning} onInspect={setActiveImageId} />}
            />
          </div>

          <div className="mt-10">
            <DesktopFrame image={MLC_IMAGES.webRecipes} onInspect={setActiveImageId} />
          </div>
        </section>

        <section
          id="process"
          className="scroll-mt-20 py-16 sm:py-24 border-b border-neutral-200/80 dark:border-neutral-800/80"
        >
          <ScrollReveal className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              03 / Process &amp; Exploration
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Testing Real States &amp; Color Contrast Early
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Before locking a design into production, I like to test how a screen holds up across
              real everyday scenarios and make sure the colors stay easy to read. I have worked with
              tools like Figma, Illustrator, Inkscape, SVG, and Canva, and lately I pair AI tools
              like Claude Design directly with code to explore layout ideas and color palettes fast
              before fine-tuning spacing, typography, and Tailwind styles by hand.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="mt-8">
            <InteractivePlayground />
          </ScrollReveal>

          <div className="mt-10 space-y-10">
            <CanvasFrame image={MLC_IMAGES.statesMatrix} onInspect={setActiveImageId} />
            <CanvasFrame image={MLC_IMAGES.colorSystem} onInspect={setActiveImageId} />
          </div>
        </section>

        <section id="background" className="scroll-mt-20 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                04 / Background
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                Bridging Design &amp; Full-Stack Engineering
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                With a background in Computer Science and Creative Technologies from the University
                of Regina, I do my best work when I can shape the user experience, build reusable UI
                components, and engineer the backend logic together.
              </p>

              <div className="mt-6 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Education
                </p>
                <p className="mt-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  B.Sc. Computer Science, Minor in Creative Technologies
                </p>
                <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                  University of Regina · 2015 to 2020 · NSERC USRA &amp; Academic Silver Scholar
                </p>
              </div>
            </ScrollReveal>

            <StaggerGroup className="lg:col-span-7 space-y-4">
              <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                    Lead Full Stack Developer · memoryKPR
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    Aug 2020 to Present
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Lead developer across the Angular web app, reusable Tailwind UI components, and
                  NestJS/PostgreSQL/AWS backend. Worked closely with customers during live events to
                  troubleshoot issues and ship improvements fast.
                </p>
              </StaggerItem>

              <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                    CTO &amp; Full Stack Developer · MyLifeCatcher
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    Dec 2024 to Present
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Directed the visual style and built the web, iOS, and Android app in Next.js,
                  Tailwind CSS, Capacitor, Supabase, Vercel, and AWS, shipping subscription billing,
                  push notifications, and AI-assisted daily planning.
                </p>
              </StaggerItem>

              <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                    Lead Developer &amp; Researcher · ISM &amp; University of Regina
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    May 2017 to Jun 2020
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Built and published the URMaps iOS/Android app (pathfinding, indoor navigation,
                  and AR) and co-authored an{' '}
                  <a
                    href="https://dl.acm.org/doi/10.1145/3463914.3463918"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-neutral-400 underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
                  >
                    ACM ICVARS 2021 published AR usability study
                  </a>{' '}
                  for people living with dementia and care partners.
                </p>
              </StaggerItem>

              <StaggerItem className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:hover:border-neutral-700">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                    Community &amp; Mentorship
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    2022 to Present
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Board of Directors at SYPE Regina Chapter and technical mentor (Maven) for
                  Cultivator&apos;s 24-Hour Startup events, helping startup teams scope ideas,
                  sharpen their UI, and ship under tight deadlines.
                </p>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200/80 dark:border-neutral-800/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-medium text-neutral-800 dark:text-neutral-200">
              Matthew Hamilton
            </span>{' '}
            · Built with Next.js, TypeScript &amp; Tailwind CSS.
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
            <a
              href="mailto:matthewhyqr@gmail.com"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              matthewhyqr@gmail.com
            </a>
            <a
              href="https://github.com/StrixOSG"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/matthew-hamilton-aa3271108"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <PeekingOwlLink href={classicHref} />
          </div>
        </div>
      </footer>

      <Lightbox
        images={ALL_SHOWCASE_IMAGES}
        activeId={activeImageId}
        onClose={() => setActiveImageId(null)}
        onSelect={setActiveImageId}
      />
    </div>
    </MotionConfig>
  );
}
