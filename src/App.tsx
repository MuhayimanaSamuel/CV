import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Coffee,
  Compass,
  Copy,
  FlaskConical,
  Github,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Shield,
  Sun,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CyberCoreCanvas, type CameraPreset } from './components/CyberCoreCanvas';
import { Navbar } from './components/Navbar';
import { Portrait3DCard } from './components/Portrait3DCard';
import { ProjectModal } from './components/ProjectModal';
import { Tilt3DCard } from './components/Tilt3DCard';
import {
  CASUAL_CONTACT_COPY,
  CONTACT_CHANNELS,
  FEATURED_PROJECTS,
  OFF_THE_CLOCK,
  PROFILE,
  SKILL_GROUPS,
  UPCOMING_INITIATIVES,
  type ProjectDetail,
  type SkillGroup,
} from './data/profile';

type SkillFilter = 'all' | SkillGroup['id'];

function getSkillIcon(id: SkillGroup['id']) {
  switch (id) {
    case 'cybersecurity':
      return Shield;
    case 'data-science':
      return BarChart3;
    case 'fullstack':
      return Code2;
  }
}

function getContactIcon(id: string) {
  switch (id) {
    case 'email':
      return Mail;
    case 'whatsapp':
      return MessageCircle;
    case 'github':
      return Github;
    case 'instagram':
      return Instagram;
    default:
      return Mail;
  }
}

function getOffClockIcon(index: number) {
  switch (index) {
    case 0:
      return FlaskConical;
    case 1:
      return Coffee;
    case 2:
      return MapPin;
    default:
      return MessageCircle;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [projectImgErrors, setProjectImgErrors] = useState<Record<string, boolean>>({});

  // 3D Spatial Viewport Controls
  const [inspect3D, setInspect3D] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [presetTrigger, setPresetTrigger] = useState(0);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Allow ESC or H key in 3D Inspect mode
  useEffect(() => {
    if (!inspect3D) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspect3D(false);
      } else if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspect3D]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const selectPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setPresetTrigger((n) => n + 1);
  };

  const visibleSkillGroups =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === skillFilter);

  return (
    <div
      id="top"
      className="relative min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#060709] dark:text-zinc-100 transition-colors duration-200"
    >
      {/* Interactive 3D Three.js Cybersecurity Core Canvas across the entire site */}
      <div className="no-print">
        <CyberCoreCanvas
          theme={theme}
          interactiveMode={inspect3D}
          explodeAmount={explodeAmount}
          cameraPreset={cameraPreset}
          presetTrigger={presetTrigger}
        />
      </div>

      {/* Main Responsive 3D CV Content Layer */}
      <div
        className={`relative z-10 flex-1 flex flex-col transition-opacity duration-300 ${
          inspect3D ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
        aria-hidden={inspect3D}
      >
        <Navbar />

        <main className="flex-1">
          {/* Hero Split Section */}
          <section className="max-w-[1200px] mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">
            {/* Sub-header Utility Bar: Location, 3D View Toggle, Theme Toggle */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDockCollapsed(false);
                    setInspect3D(true);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-blue-600/40 bg-blue-600/10 text-blue-700 dark:text-blue-300 hover:bg-blue-600/20 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D View</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span>Light mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-blue-600" />
                      <span>Dark mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 2-Column Balanced 3D Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7">
                <Tilt3DCard intensity={6}>
                  <div className="h-full flex flex-col justify-between gap-8 rounded-2xl bg-white/92 dark:bg-[#0E1116]/90 p-6 sm:p-9 border border-zinc-200 dark:border-zinc-800 shadow-xl">
                    <div className="space-y-5">
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {PROFILE.shortRole}
                      </p>

                      <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-bold tracking-tight leading-[1.06] text-zinc-900 dark:text-zinc-50 text-balance">
                        {PROFILE.name}
                      </h1>

                      <p className="text-base sm:text-lg font-medium leading-relaxed text-zinc-800 dark:text-zinc-200 max-w-2xl">
                        {PROFILE.headline}
                      </p>

                      <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[65ch]">
                        Bridging executive security leadership, offensive penetration testing in
                        Python, data science, and full-stack software engineering from Kigali,
                        Rwanda.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <a
                        href="#projects"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-[#060709]"
                      >
                        <span>Explore Selected Work</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <a
                        href="#about"
                        className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:underline underline-offset-4 decoration-blue-600 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                      >
                        Read Executive Summary
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>

              <div className="lg:col-span-5">
                <Portrait3DCard
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  name={PROFILE.name}
                  subtitle="CISO, Orlabs Tech Industries · Kigali"
                />
              </div>
            </div>

            {/* Full-Width Key Credentials 3D Strip */}
            <div className="mt-10">
              <Tilt3DCard intensity={4}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 rounded-2xl bg-white/92 dark:bg-[#0E1116]/90 p-6 sm:p-7 border border-zinc-200 dark:border-zinc-800 shadow-lg">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Leadership Role
                    </div>
                    <div className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      CISO, Orlabs Tech Industries
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Education
                    </div>
                    <div className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {PROFILE.education.credential}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400">
                      {PROFILE.education.institution}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Base Location
                    </div>
                    <div className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {PROFILE.location}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Primary Disciplines
                    </div>
                    <div className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      Security · Data Science · Full-Stack
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </section>

          {/* Executive Summary & Education Section */}
          <section
            id="about"
            className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white/62 dark:bg-[#090B0F]/62"
          >
            <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
              <Tilt3DCard intensity={4}>
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                  <div className="lg:col-span-4 space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                        About Me
                      </h2>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Executive Summary &amp; Academic Background
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-5">
                      <div>
                        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          Current Appointment
                        </div>
                        <div className="mt-1 font-medium text-sm text-zinc-900 dark:text-zinc-100">
                          Chief Information Security Officer (CISO)
                        </div>
                        <div className="text-sm text-zinc-600 dark:text-zinc-400">
                          Orlabs Tech Industries
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70">
                        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          Secondary Education
                        </div>
                        <div className="mt-1 font-medium text-sm text-zinc-900 dark:text-zinc-100">
                          {PROFILE.education.credential}
                        </div>
                        <div className="text-sm text-zinc-600 dark:text-zinc-400">
                          {PROFILE.education.institution} · {PROFILE.education.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    {PROFILE.executiveSummary.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-base sm:text-[17px] leading-[1.75] text-zinc-700 dark:text-zinc-300 max-w-[70ch]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </section>

          {/* Skills & Core Capabilities Section */}
          <section
            id="skills"
            className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/55 dark:bg-[#060709]/55"
          >
            <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                    Core Capabilities
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl">
                    Three complementary engineering domains spanning security leadership,
                    quantitative data science, and full-stack architecture.
                  </p>
                </div>

                {/* Interactive Segmented Filter Control */}
                <div
                  role="group"
                  aria-label="Filter skill categories"
                  className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0E1116]"
                >
                  {(
                    [
                      { id: 'all', label: 'All Disciplines' },
                      { id: 'cybersecurity', label: 'Cybersecurity' },
                      { id: 'data-science', label: 'Data & ML' },
                      { id: 'fullstack', label: 'Full-Stack' },
                    ] as const
                  ).map((tab) => {
                    const active = skillFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSkillFilter(tab.id)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          active
                            ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  visibleSkillGroups.length === 1 ? 'lg:grid-cols-1 max-w-2xl' : 'lg:grid-cols-3'
                }`}
              >
                {visibleSkillGroups.map((group) => {
                  const Icon = getSkillIcon(group.id);
                  return (
                    <Tilt3DCard key={group.id} intensity={9}>
                      <article className="h-full flex flex-col justify-between p-7 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 shadow-xl">
                        <div>
                          <div className="flex items-center justify-between gap-4 mb-6">
                            <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                              {group.index}
                            </span>
                            <div className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#060709] flex items-center justify-center text-blue-600 dark:text-blue-400">
                              <Icon className="w-5 h-5" />
                            </div>
                          </div>

                          <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                            {group.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {group.summary}
                          </p>
                        </div>

                        <ul className="mt-7 pt-5 border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800/70">
                          {group.skills.map((skill) => (
                            <li
                              key={skill}
                              className="py-2.5 first:pt-0 last:pb-0 text-sm font-medium text-zinc-800 dark:text-zinc-200 flex items-center justify-between gap-3"
                            >
                              <span>{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Featured Projects Section */}
          <section
            id="projects"
            className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white/62 dark:bg-[#090B0F]/62"
          >
            <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24 space-y-10">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                  Featured Projects
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl">
                  Applied cybersecurity tooling and ongoing engineering across data science and
                  full-stack systems.
                </p>
              </div>

              {/* Featured Project 3D Showcase Cards */}
              {FEATURED_PROJECTS.map((project) => (
                <Tilt3DCard key={project.id} intensity={5}>
                  <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xl">
                    <div className="lg:col-span-6 relative bg-zinc-900">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Inspect ${project.title} project overview`}
                        className="group block w-full h-full min-h-[260px] lg:min-h-[380px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                      >
                        {!projectImgErrors[project.id] ? (
                          <img
                            src={project.imageUrl}
                            alt={project.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setProjectImgErrors((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full lg:h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-zinc-900 via-[#0E1116] to-blue-950/50 text-zinc-200">
                            <Shield className="w-12 h-12 text-blue-500" />
                            <span className="font-display text-xl font-semibold">
                              {project.title}
                            </span>
                          </div>
                        )}
                      </button>
                    </div>

                    <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
                      <div className="space-y-4">
                        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {project.category}
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                          {project.title}
                        </h3>

                        <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {project.description}
                        </p>

                        <ul className="pt-3 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                          {project.capabilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="text-blue-600 dark:text-blue-400 font-mono text-xs mt-1">
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-4">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <Github className="w-4 h-4" />
                          <span>View GitHub Repository</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="no-print inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          Architecture Brief
                        </button>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              ))}

              {/* More Projects Coming Soon 3D Card */}
              <Tilt3DCard intensity={4}>
                <article className="p-7 sm:p-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                        <Layers className="w-4 h-4" />
                        <span>In Active Development</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        More Projects Coming Soon
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        Ongoing engineering work across Data Science, Machine Learning, and
                        Full-Stack Web Development is actively being prepared for public release.
                      </p>
                      <div className="pt-2">
                        <a
                          href="https://github.com/MuhayimanaSamuel"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
                        >
                          <span>Follow updates on GitHub</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 lg:pt-0 lg:pl-8 lg:border-l border-zinc-200 dark:border-zinc-800">
                      {UPCOMING_INITIATIVES.map((initiative) => (
                        <div key={initiative.domain} className="space-y-2">
                          <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {initiative.domain}
                          </h4>
                          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {initiative.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </div>
          </section>

          {/* 5. Off the Clock / Personal Touch 3D Card Section */}
          <section
            id="off-the-clock"
            className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/55 dark:bg-[#060709]/55"
          >
            <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
              <Tilt3DCard intensity={5}>
                <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 p-7 sm:p-10 shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-4 space-y-3">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                        <Compass className="w-4 h-4" />
                        <span>Personal Touch</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                        {OFF_THE_CLOCK.title}
                      </h2>
                      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                        {OFF_THE_CLOCK.lead}
                      </p>

                      <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {OFF_THE_CLOCK.offScreenLabel}
                        </div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                          {OFF_THE_CLOCK.offScreenInterests.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:pl-8 lg:border-l border-zinc-200 dark:border-zinc-800">
                      {OFF_THE_CLOCK.items.map((item, idx) => {
                        const ItemIcon = getOffClockIcon(idx);
                        return (
                          <div
                            key={item.label}
                            className="space-y-2 pb-5 sm:pb-0 border-b sm:border-b-0 border-zinc-100 dark:border-zinc-800/80 last:border-b-0 last:pb-0"
                          >
                            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                              <ItemIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                              <span>{item.label}</span>
                            </div>
                            <p className="font-display text-base font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                              {item.value}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </div>
          </section>

          {/* 6. Casual Contact & Social Links Section */}
          <section
            id="contact"
            className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white/62 dark:bg-[#090B0F]/62"
          >
            <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <Tilt3DCard intensity={6}>
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 p-7 sm:p-8 shadow-xl space-y-5">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                      {CASUAL_CONTACT_COPY.headline}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {CASUAL_CONTACT_COPY.body}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href="mailto:samuelmuhayimana001@gmail.com?subject=Inquiry%20%E2%80%94%20Muhayimana%20Samuel"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Shoot Me a Message</span>
                      </a>

                      <a
                        href="https://github.com/MuhayimanaSamuel"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = getContactIcon(channel.id);
                  const isCopied = copiedId === channel.id;
                  return (
                    <Tilt3DCard key={channel.id} intensity={9}>
                      <div className="h-full p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 shadow-lg flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#060709] flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                {channel.label}
                              </div>
                              <a
                                href={channel.href}
                                target={channel.external ? '_blank' : undefined}
                                rel={channel.external ? 'noopener noreferrer' : undefined}
                                className="block text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate transition-colors"
                              >
                                {channel.displayValue}
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3">
                          <a
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
                          >
                            <span>{channel.external ? 'Open profile' : 'Compose email'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopy(channel.id, channel.copyValue)}
                            aria-label={`Copy ${channel.label}`}
                            className="no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/95 dark:bg-[#060709]/95">
          <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <div>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#about"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
              >
                About
              </a>
              <a
                href="#skills"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
              >
                Projects
              </a>
              <a
                href="#off-the-clock"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
              >
                Off the Clock
              </a>
              <a
                href="#contact"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
              >
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* 3D Inspect Mode Minimal Title & Collapsible Bottom Dock */}
      {inspect3D && (
        <div className="no-print fixed inset-0 z-30 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
          {/* Minimal Top-Left Specification & Return Button */}
          <div className="flex items-center justify-between gap-4 pointer-events-auto">
            <div className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 shadow-lg">
              <div className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {PROFILE.name} · 3D Security Core
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Drag to orbit · Scroll to zoom
              </div>
            </div>

            <button
              type="button"
              onClick={() => setInspect3D(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to CV</span>
            </button>
          </div>

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div className="w-full flex flex-col items-center pointer-events-none">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 text-zinc-700 dark:text-zinc-300 shadow-md hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Show Controls</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hide Controls</span>
                </>
              )}
            </button>

            <div
              className={`pointer-events-auto w-full max-w-[900px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E1116]/95 px-5 py-4 shadow-2xl transition-transform duration-300 ${
                dockCollapsed ? 'translate-y-[140%]' : 'translate-y-0'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Exploded Layers Slider */}
                <label className="flex items-center gap-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 min-w-[200px] flex-1">
                  <span className="whitespace-nowrap">Explode Layers</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={explodeAmount}
                    onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <span className="font-mono tabular-nums w-9 text-right">
                    {Math.round(explodeAmount * 100)}%
                  </span>
                </label>

                {/* Camera Presets */}
                <div className="flex items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#060709]">
                  {(
                    [
                      { id: 'overview', label: 'Overview' },
                      { id: 'core', label: 'Security Core' },
                      { id: 'orbital', label: 'Orbital View' },
                    ] as const
                  ).map((view) => {
                    const active = cameraPreset === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => selectPreset(view.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
