import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  FileSpreadsheet,
  Handshake,
  Landmark,
  Mail,
  Megaphone,
  MessageCircle,
  Truck,
  Users,
} from 'lucide-react';
import { HeroScene3D } from './components/HeroScene3D';
import {
  COMPANY_CHALLENGES,
  CONTACT_EMAIL,
  DEPARTMENTS,
  DepartmentId,
  FAQ_ITEMS,
  HERO_METRICS,
  TRAINING_PROGRAMS,
  WHATSAPP_DEMO_URL,
} from './data/pitchContent';

const DEPARTMENT_ICONS: Record<
  DepartmentId,
  React.ComponentType<{ className?: string }>
> = {
  prod: Factory,
  supply: Truck,
  fin: Landmark,
  sales: Handshake,
  proc: FileSpreadsheet,
  mkt: Megaphone,
  hr: Users,
};

export default function App() {
  const [activeDepartment, setActiveDepartment] =
    useState<DepartmentId | null>('fin');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const selectedDeptObj = activeDepartment
    ? DEPARTMENTS.find((d) => d.id === activeDepartment) ?? null
    : null;

  const handleInspectIn3D = (id: DepartmentId) => {
    setActiveDepartment(id);
    const stageEl = document.getElementById('stage-3d');
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-black/95">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-3">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            People <span className="text-cyan-400">Connect</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
          >
            <a
              href="#challenges"
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              Challenges
            </a>
            <a
              href="#functions"
              className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
            >
              Functions
            </a>
            <a
              href="#programs"
              className="hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
            >
              Training
            </a>
            <a
              href="#faq"
              className="hover:text-violet-300 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={WHATSAPP_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book a Demo</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero + Interactive 3D Department Map */}
        <section className="mx-auto max-w-[1240px] px-6 py-5 lg:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left Pitch Column */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Practical AI training for companies · On-site &amp; live
                  online
                </p>

                <h1
                  className="mt-2 font-display font-bold tracking-tight text-white leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)',
                    textWrap: 'balance',
                  }}
                >
                  Make AI work{' '}
                  <span className="text-emerald-400">for every team</span>
                </h1>

                <p className="mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed text-zinc-300">
                  Most companies do not lack AI tools—their teams just lose hours
                  each week to manual handovers, scattered files, and repetitive
                  drafting. We train your staff to solve real daily work safely.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Book a Demo on WhatsApp</span>
                  </a>

                  <a
                    href="#functions"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-sky-300 hover:border-sky-400 hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>See Function Bottlenecks</span>
                  </a>
                </div>
              </div>

              {/* Clean Tabular Proof Strip */}
              <div className="grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4">
                {HERO_METRICS.map((metric, idx) => {
                  const metricColors = [
                    'text-cyan-300',
                    'text-emerald-300',
                  ];
                  return (
                    <div key={metric.label}>
                      <div
                        className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${
                          metricColors[idx % metricColors.length]
                        }`}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-zinc-400">
                        {metric.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive 3D Viewport + Live Bottleneck Inspector */}
            <div id="stage-3d" className="lg:col-span-7 flex flex-col gap-2">
              <HeroScene3D
                activeDepartment={activeDepartment}
                onSelectDepartment={setActiveDepartment}
              />

              <div className="rounded-xl border border-zinc-800 bg-[#0A0C10] p-3.5">
                {selectedDeptObj ? (
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="min-w-0 space-y-2">
                      <div className="text-sm font-bold tracking-tight">
                        <span style={{ color: selectedDeptObj.accentHex }}>
                          {selectedDeptObj.name}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-200 leading-relaxed">
                        <strong className="text-amber-300 font-semibold">
                          Problem:{' '}
                        </strong>
                        {selectedDeptObj.painPoint}
                      </p>
                      <p className="text-sm text-zinc-100 leading-relaxed">
                        <strong className="text-emerald-300 font-semibold">
                          Practical fix:{' '}
                        </strong>
                        {selectedDeptObj.practicalFix}
                      </p>
                    </div>

                    <a
                      href={selectedDeptObj.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2.5 text-xs font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Book Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-cyan-300">
                        Click any station in the 3D view above
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-300">
                        Inspect the daily bottleneck and practical AI fix for
                        each function.
                      </p>
                    </div>
                    <a
                      href={WHATSAPP_DEMO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Book Demo on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Practical Challenges Companies Face Today */}
        <section
          id="challenges"
          className="border-t border-zinc-800 bg-[#050608] py-5 lg:py-6"
        >
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Why most teams stall{' '}
                <span className="text-amber-300">
                  when trying AI on their own
                </span>
              </h2>
              <p className="text-sm text-zinc-400">
                Three roadblocks before structured training
              </p>
            </div>

            <div className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {COMPANY_CHALLENGES.map((item, idx) => {
                const indexColors = [
                  'text-amber-300',
                  'text-rose-400',
                  'text-cyan-300',
                ];
                return (
                  <div
                    key={item.index}
                    className="rounded-xl border border-zinc-800 bg-[#0A0C10] p-4"
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                          indexColors[idx % indexColors.length]
                        }`}
                      >
                        {item.index}
                      </span>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2: Function Bottlenecks & Practical Fixes */}
        <section
          id="functions"
          className="border-t border-zinc-800 bg-black py-5 lg:py-6"
        >
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  Practical fixes across{' '}
                  <span className="text-cyan-300">seven functions</span>
                </h2>
                <p className="mt-0.5 text-sm text-zinc-300">
                  Real daily problems—and the hands-on workflows your teams
                  practice in training.
                </p>
              </div>
              <a
                href={WHATSAPP_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book a Demo</span>
              </a>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {DEPARTMENTS.map((dept, index) => {
                const Icon = DEPARTMENT_ICONS[dept.id];
                const isSelected = activeDepartment === dept.id;
                const spanClasses =
                  index === 0
                    ? 'lg:col-span-2'
                    : index === 6
                      ? 'md:col-span-2 lg:col-span-1'
                      : '';

                return (
                  <article
                    key={dept.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${spanClasses} ${
                      isSelected
                        ? 'border-cyan-400 bg-[#0E131B]'
                        : 'border-zinc-800 bg-[#0A0C10] hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black shrink-0"
                            style={{ color: dept.accentHex }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3
                            className="font-display text-base font-bold truncate"
                            style={{ color: dept.accentHex }}
                          >
                            {dept.name}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleInspectIn3D(dept.id)}
                          className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Show in 3D
                        </button>
                      </div>

                      <div
                        className={`mt-2.5 ${
                          index === 0
                            ? 'lg:grid lg:grid-cols-2 lg:gap-4 lg:items-start'
                            : ''
                        }`}
                      >
                        <div className="space-y-1.5 text-xs sm:text-sm leading-snug">
                          <p className="text-zinc-300">
                            <span className="font-semibold text-amber-300">
                              Problem:{' '}
                            </span>
                            {dept.painPoint}
                          </p>
                          <p className="text-zinc-100">
                            <span className="font-semibold text-emerald-300">
                              Fix:{' '}
                            </span>
                            {dept.practicalFix}
                          </p>
                        </div>

                        <ul
                          className={`space-y-1 text-xs text-zinc-300 ${
                            index === 0
                              ? 'mt-2.5 lg:mt-0 border-t lg:border-t-0 lg:border-l border-zinc-800 pt-2 lg:pt-0 lg:pl-4'
                              : 'mt-2.5 border-t border-zinc-800 pt-2'
                          }`}
                        >
                          {dept.dailyTasks.map((task) => (
                            <li key={task} className="flex items-start gap-1.5">
                              <span
                                className="font-mono font-bold shrink-0"
                                style={{ color: dept.accentHex }}
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-zinc-800">
                      <a
                        href={dept.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                      >
                        <span>Book Demo for {dept.shortLabel}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Training Steps */}
        <section
          id="programs"
          className="border-t border-zinc-800 bg-[#050608] py-5 lg:py-6"
        >
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Simple{' '}
                <span className="text-emerald-400">steps to team adoption</span>
              </h2>
              <p className="text-sm text-zinc-300">
                On-site or live online—around your business, roles, and
                functions.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {TRAINING_PROGRAMS.map((prog, idx) => {
                const titleColors = [
                  'text-sky-300',
                  'text-emerald-300',
                  'text-violet-300',
                ];
                return (
                  <div
                    key={prog.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 ${
                      prog.featured
                        ? 'border-emerald-500/70 bg-[#071512]'
                        : 'border-zinc-800 bg-[#0A0C10]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-medium text-amber-300">
                        {prog.audience}
                        {prog.featured ? ' · Most popular' : ''}
                      </div>
                      <h3
                        className={`mt-1 font-display text-lg font-bold ${
                          titleColors[idx % titleColors.length]
                        }`}
                      >
                        {prog.title}
                      </h3>

                      <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-zinc-200">
                        {prog.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span
                              className="font-mono font-bold text-cyan-400 shrink-0"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4">
                      <a
                        href={prog.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                          prog.featured
                            ? 'bg-emerald-400 text-black hover:bg-emerald-300'
                            : 'border border-zinc-700 bg-zinc-950 text-sky-300 hover:border-sky-400 hover:text-sky-200'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{prog.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: FAQ & Direct WhatsApp Demo */}
        <section
          id="faq"
          className="border-t border-zinc-800 bg-black py-5 lg:py-6"
        >
          <div className="mx-auto max-w-[1240px] px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-display text-xl font-bold tracking-tight text-violet-300">
                Common questions
              </h2>

              <div className="mt-2.5 divide-y divide-zinc-800 border-y border-zinc-800">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span
                          className={`font-display text-sm sm:text-base font-semibold transition-colors ${
                            isOpen ? 'text-cyan-300' : 'text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 text-cyan-300'
                              : 'text-zinc-400'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl border border-zinc-800 bg-[#0A0C10] p-4">
              <h3 className="font-display text-lg font-bold text-amber-300">
                Skip the forms—book on WhatsApp
              </h3>

              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={WHATSAPP_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-bold text-black hover:bg-emerald-300 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book a Demo on WhatsApp</span>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-xs sm:text-sm font-medium text-sky-300 hover:border-sky-400 hover:text-sky-200 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-800 bg-black py-3.5">
        <div className="mx-auto flex max-w-[1240px] flex-col sm:flex-row items-center justify-between gap-2 px-6 text-xs text-zinc-400">
          <div>
            © 2023 People Connect · Kochi · Bengaluru · Hyderabad · Chennai ·
            Dubai
          </div>
          <div className="text-cyan-300/90">
            Practical AI training for business teams
          </div>
        </div>
      </footer>
    </div>
  );
}
