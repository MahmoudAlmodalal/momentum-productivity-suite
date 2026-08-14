'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  ListChecks,
  Menu,
  Play,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: ListChecks,
    eyebrow: 'Plan clearly',
    title: 'Tasks that move work forward',
    description: 'Turn a busy list into a calm, prioritized plan with deadlines, categories, and progress in one view.',
    accent: 'sage',
  },
  {
    icon: Target,
    eyebrow: 'Build consistency',
    title: 'Habits with visible momentum',
    description: 'Make routines measurable, keep streaks alive, and use small wins to build lasting consistency.',
    accent: 'amber',
  },
  {
    icon: Clock3,
    eyebrow: 'Protect focus',
    title: 'Deep work, timed well',
    description: 'Use focused Pomodoro sessions and intentional breaks to make your best work easier to repeat.',
    accent: 'blue',
  },
  {
    icon: BarChart3,
    eyebrow: 'Learn weekly',
    title: 'Progress you can understand',
    description: 'See where your time goes with practical reports that turn activity into better decisions.',
    accent: 'violet',
  },
] as const;

const steps = [
  ['01', 'Capture what matters', 'Collect tasks, habits, and commitments before they get lost in your head.'],
  ['02', 'Choose your focus', 'Shape a realistic day around the work that deserves your attention now.'],
  ['03', 'Build momentum', 'Review your progress, adjust your system, and keep moving with intention.'],
] as const;

const sampleTasks = [
  { label: 'Outline the product launch', tag: 'High focus', done: true },
  { label: 'Review weekly priorities', tag: 'Planning', done: false },
  { label: 'Read for 20 minutes', tag: 'Habit', done: false },
];

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f5]">
        <div className="flex items-center gap-3 text-sm font-medium text-[#52645b]">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#6f907b]" />
          Preparing your workspace
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f8f5] text-[#17231d]">
      <header className="sticky top-0 z-50 border-b border-[#dfe6df]/80 bg-[#f7f8f5]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" className="group flex items-center gap-3" aria-label="Momentum home">
            <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#17231d] text-[#e8f1e8] shadow-[0_8px_20px_rgba(23,35,29,0.16)] transition-transform duration-200 group-hover:-rotate-3">
              <Zap className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-[#17231d]">Momentum</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#64736a] md:flex" aria-label="Main navigation">
            <a className="transition-colors hover:text-[#17231d]" href="#features">Features</a>
            <a className="transition-colors hover:text-[#17231d]" href="#workflow">How it works</a>
            <a className="transition-colors hover:text-[#17231d]" href="#principles">Principles</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#52645b] transition-colors hover:text-[#17231d]">
              Sign in
            </Link>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#17231d] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(23,35,29,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2d4436]">
              Start building
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            className="rounded-xl p-2 text-[#17231d] md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#dfe6df] bg-[#f7f8f5] px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-4 text-sm font-semibold text-[#52645b]" aria-label="Mobile navigation">
              <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="#workflow" onClick={() => setMenuOpen(false)}>How it works</a>
              <a href="#principles" onClick={() => setMenuOpen(false)}>Principles</a>
              <div className="flex gap-3 border-t border-[#dfe6df] pt-4">
                <Link href="/login" className="rounded-full border border-[#cbd8ce] px-4 py-2.5">Sign in</Link>
                <Link href="/register" className="rounded-full bg-[#17231d] px-4 py-2.5 text-white">Start building</Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="hero-grid relative border-b border-[#e3e9e2]">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-28 lg:pt-24">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#cbd8ce] bg-white/70 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#557060]">
                <Sparkles className="h-3.5 w-3.5 text-[#c88c3d]" />
                A calmer way to make progress
              </div>
              <h1 className="max-w-[680px] text-balance text-[3.35rem] font-semibold leading-[0.98] tracking-[-0.065em] text-[#17231d] sm:text-6xl lg:text-[5.6rem]">
                Build a rhythm for work that matters.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#64736a] sm:text-xl">
                Momentum brings tasks, habits, focus sessions, and reflection into one thoughtful workspace—so progress feels clear, not chaotic.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#17231d] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(23,35,29,0.17)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2d4436]">
                  Create your workspace
                  <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a href="#workflow" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cbd8ce] bg-white/60 px-6 py-3.5 text-base font-semibold text-[#34473b] transition-colors hover:bg-white">
                  <Play className="h-4 w-4 fill-current" />
                  See how it works
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#718077]">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#6f907b]" />No credit card required</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#6f907b]" />Built for real routines</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] lg:justify-self-end">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#efd9b1]/50 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#cadfd0]/70 blur-3xl" />
              <div className="relative rounded-[28px] border border-white/90 bg-[#17231d] p-3 shadow-[0_28px_80px_rgba(36,58,45,0.22)] sm:p-4">
                <div className="overflow-hidden rounded-[21px] bg-[#f7f8f5]">
                  <div className="flex items-center justify-between border-b border-[#e1e8e0] px-5 py-4 sm:px-6">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#84958a]">Tuesday, 14 May</div>
                      <div className="mt-1 text-lg font-semibold tracking-[-0.03em] text-[#17231d]">Good morning, Alex</div>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dce9de] text-xs font-bold text-[#557060]">AS</div>
                  </div>
                  <div className="grid gap-4 p-5 sm:grid-cols-[1.08fr_0.92fr] sm:p-6">
                    <div className="rounded-2xl border border-[#e0e8df] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#84958a]">Today&apos;s focus</span>
                        <span className="rounded-full bg-[#e8f1e8] px-2 py-1 text-[10px] font-bold text-[#557060]">3 of 5</span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {sampleTasks.map((task) => (
                          <div key={task.label} className="flex items-center gap-3">
                            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${task.done ? 'border-[#6f907b] bg-[#6f907b] text-white' : 'border-[#cbd8ce] text-transparent'}`}>
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                            <div className="min-w-0">
                              <div className={`truncate text-sm font-medium ${task.done ? 'text-[#9aaa9f] line-through' : 'text-[#34473b]'}`}>{task.label}</div>
                              <div className="mt-0.5 text-[10px] font-medium text-[#a0afa5]">{task.tag}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#e9eee8]"><div className="h-full w-[62%] rounded-full bg-[#6f907b]" /></div>
                    </div>
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-[#dce9de] p-4">
                        <div className="flex items-center justify-between text-[#557060]"><span className="text-xs font-semibold uppercase tracking-[0.13em]">Focus time</span><Clock3 className="h-4 w-4" /></div>
                        <div className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-[#294334]">02:18</div>
                        <div className="mt-1 text-xs text-[#6a8573]">+18% from last week</div>
                      </div>
                      <div className="rounded-2xl border border-[#e0e8df] bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#84958a]">Weekly rhythm</span><BarChart3 className="h-4 w-4 text-[#9caf9f]" /></div>
                        <div className="mt-5 flex h-14 items-end gap-1.5">
                          {[35, 58, 42, 78, 66, 91, 52].map((height, index) => <div key={index} className={`flex-1 rounded-t-md ${index === 5 ? 'bg-[#c88c3d]' : 'bg-[#cbded0]'}`} style={{ height: `${height}%` }} />)}
                        </div>
                        <div className="mt-2 flex justify-between text-[9px] font-semibold uppercase tracking-wider text-[#a0afa5]"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#e1e8e0] bg-[#f1f5ef] px-5 py-3 text-xs sm:px-6"><span className="font-medium text-[#728178]">One step at a time.</span><span className="font-semibold text-[#557060]">Keep going →</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#e3e9e2] bg-white/60">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-6 text-sm sm:px-8 lg:px-10">
            <span className="font-medium text-[#84958a]">A simple system for intentional work</span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[#6a7c70]"><span className="inline-flex items-center gap-2"><ListChecks className="h-4 w-4" />Tasks</span><span className="inline-flex items-center gap-2"><Target className="h-4 w-4" />Habits</span><span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" />Focus</span><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />Calendar</span></div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="max-w-md">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c88c3d]">Everything in one rhythm</span>
              <h2 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#17231d] sm:text-5xl">The essentials, without the noise.</h2>
              <p className="mt-6 text-lg leading-8 text-[#718077]">Momentum is designed to help you decide what matters, protect the time to do it, and notice the progress you are making.</p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#557060]"><span className="h-2 w-2 rounded-full bg-[#c88c3d]" />A workspace that gets out of your way</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, eyebrow, title, description, accent }) => (
                <article key={title} className={`group rounded-[22px] border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(38,59,45,0.08)] ${accent === 'sage' ? 'border-[#cfdfd2] bg-[#edf5ee]' : accent === 'amber' ? 'border-[#ead9bd] bg-[#fbf4e8]' : accent === 'blue' ? 'border-[#d3e0e8] bg-[#eef5f8]' : 'border-[#dfd7e8] bg-[#f5f0f8]'}`}>
                  <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#7b8b81]">{eyebrow}</span><Icon className="h-5 w-5 text-[#6f907b] transition-transform duration-200 group-hover:scale-110" /></div>
                  <h3 className="mt-9 text-xl font-semibold tracking-[-0.035em] text-[#24352b]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#718077]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="scroll-mt-24 bg-[#17231d] text-[#eef5ef]">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-10 lg:py-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#e1b76f]">A system you can keep</span>
              <h2 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">Progress becomes easier when the next step is obvious.</h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-[#b6c5b9]">Start with a clear intention, make space for focused work, then use your own data to improve the week that follows.</p>
              <Link href="/register" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8f1e8] px-5 py-3 text-sm font-semibold text-[#294334] transition-colors hover:bg-white">Try Momentum free <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="divide-y divide-[#3c5142] rounded-[24px] border border-[#3c5142] bg-[#203127]/70 px-6 sm:px-8">
              {steps.map(([number, title, description]) => (
                <div key={number} className="grid gap-4 py-7 sm:grid-cols-[58px_0.85fr_1.15fr] sm:items-start sm:gap-6">
                  <span className="text-sm font-semibold text-[#e1b76f]">{number}</span>
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#eff6f0]">{title}</h3>
                  <p className="text-sm leading-6 text-[#aebfb2]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="principles" className="scroll-mt-24 border-b border-[#e3e9e2] bg-[#fbfcfa]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-10 lg:py-28">
            <div className="rounded-[26px] border border-[#e0e8df] bg-[#edf5ee] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#557060]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white"><Sparkles className="h-4 w-4" /></span>Designed around attention</div>
              <blockquote className="mt-8 text-3xl font-medium leading-tight tracking-[-0.045em] text-[#294334]">“The goal isn&apos;t to do more. It&apos;s to make the right work easier to return to.”</blockquote>
              <div className="mt-8 flex items-center gap-3"><div className="h-9 w-9 rounded-full bg-[#c88c3d]" /><div><div className="text-sm font-semibold text-[#34473b]">The Momentum principle</div><div className="text-xs text-[#789080]">Clarity over complexity</div></div></div>
            </div>
            <div className="max-w-lg">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c88c3d]">Less friction, more follow-through</span>
              <h2 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#17231d] sm:text-5xl">Your productivity system should feel like yours.</h2>
              <p className="mt-6 text-lg leading-8 text-[#718077]">Use the structure when you need it and keep it lightweight when you do not. Momentum adapts to the way you already think and work.</p>
              <div className="mt-8 space-y-4 text-sm font-medium text-[#4f6355]">
                {['Clear priorities instead of endless lists', 'Visible progress instead of vague effort', 'Small, repeatable actions instead of heroic sprints'].map((item) => <div key={item} className="flex items-center gap-3"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dce9de] text-[#557060]"><Check className="h-3 w-3" strokeWidth={3} /></span>{item}</div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#e1ece2]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center lg:px-10 lg:py-20">
            <div><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#557060]">Make today count</span><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-[#17231d] sm:text-5xl">Ready to find your rhythm?</h2></div>
            <Link href="/register" className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17231d] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(23,35,29,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2d4436]">Start for free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
        </section>
      </main>

      <footer className="bg-[#17231d] text-[#dce9de]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
          <div><Link href="/" className="inline-flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f1e8] text-[#17231d]"><Zap className="h-4 w-4" /></span><span className="text-lg font-semibold">Momentum</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-[#9fb0a3]">A focused workspace for turning intention into consistent progress.</p></div>
          <div><div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e1b76f]">Explore</div><div className="mt-4 space-y-3 text-sm text-[#aebfb2]"><a className="block transition-colors hover:text-white" href="#features">Features</a><a className="block transition-colors hover:text-white" href="#workflow">How it works</a><Link className="block transition-colors hover:text-white" href="/register">Get started</Link></div></div>
          <div><div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e1b76f]">Account</div><div className="mt-4 space-y-3 text-sm text-[#aebfb2]"><Link className="block transition-colors hover:text-white" href="/login">Sign in</Link><Link className="block transition-colors hover:text-white" href="/forgot">Reset password</Link></div></div>
        </div>
        <div className="border-t border-[#33483a]"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-[#809486] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10"><span>© {new Date().getFullYear()} Momentum. Built for focused progress.</span><span>Tasks · Habits · Focus · Reflection</span></div></div>
      </footer>
    </div>
  );
}
