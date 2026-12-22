import { useAppContext } from '../../context/AppContext.jsx';
import { EXAM_TRACKS } from '../../utils/constants.js';
import { cn } from '../../utils/cn.js';
import { Button } from '../common/Button.jsx';
import { Container } from '../common/Container.jsx';
import { Icon } from '../common/Icons.jsx';

export function HeroSection() {
  const { selectedTrack, setSelectedTrack } = useAppContext();
  const activeTrack = EXAM_TRACKS[selectedTrack] || EXAM_TRACKS.jee;
  const isNeet = activeTrack.id === 'neet';

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50/70 via-canvas to-canvas py-16 sm:py-24 lg:py-28"
    >
      {/* Decorative subtle pattern */}
      <div
        aria-hidden="true"
        className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3.5 py-1.5 text-xs font-semibold text-accent-700 sm:text-sm">
              <span
                className="h-2 w-2 rounded-full bg-accent-500"
                aria-hidden="true"
              />
              Focused preparation for JEE &amp; NEET aspirants
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-950 sm:text-5xl lg:text-6xl">
              Master concepts with{' '}
              <span className="text-brand-700">clarity</span>. Thrive under{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-growth-700">exam pressure</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 -z-0 h-3 rounded bg-accent-200/70"
                />
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Vidhya Thrive brings structured lessons, deliberate daily practice, and
              calm revision cycles into one unified platform designed for Class 11,
              Class 12, and dropper students preparing for India&apos;s toughest
              engineering and medical entrance exams.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/#features" variant="primary" size="lg">
                Explore Features
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
              <Button to="/#about" variant="secondary" size="lg">
                Our Philosophy
              </Button>
            </div>

            {/* Key Guarantees */}
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-ink-muted">
              {['NCERT-aligned foundations', 'Dedicated JEE & NEET tracks', 'Built for mobile & desktop'].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-growth-100 text-growth-700">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Right Interactive Study Blueprint Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
              {/* Track Switcher */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Exam Blueprint
                </span>
                <div
                  role="tablist"
                  aria-label="Select exam track preview"
                  className="inline-flex rounded-xl border border-line bg-surface-muted p-1"
                >
                  {Object.values(EXAM_TRACKS).map((track) => {
                    const active = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedTrack(track.id)}
                        className={cn(
                          'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer',
                          active
                            ? track.id === 'neet'
                              ? 'bg-growth-700 text-white shadow-sm'
                              : 'bg-brand-700 text-white shadow-sm'
                            : 'text-ink-secondary hover:text-ink'
                        )}
                      >
                        {track.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Track Heading */}
              <div className="mt-5">
                <span
                  className={cn(
                    'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold',
                    isNeet
                      ? 'bg-growth-50 text-growth-700'
                      : 'bg-brand-50 text-brand-700'
                  )}
                >
                  {activeTrack.badge}
                </span>
                <h2 className="mt-2.5 text-xl font-bold text-ink">
                  {activeTrack.label}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {activeTrack.summary}
                </p>
              </div>

              {/* Subject Breakdown */}
              <div className="mt-6 space-y-4">
                {activeTrack.subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="rounded-2xl border border-line bg-canvas p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-ink">
                        {subject.name}
                      </span>
                      <span className="tabular-nums text-xs font-semibold text-ink-muted">
                        {subject.share}% weightage
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">{subject.focus}</p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-300',
                          isNeet ? 'bg-growth-600' : 'bg-brand-600'
                        )}
                        style={{ width: `${subject.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Workflow Milestones */}
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Learning Loop
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {activeTrack.milestones.map((step, index) => (
                    <div
                      key={step}
                      className="rounded-xl bg-surface-muted px-2.5 py-2 text-center"
                    >
                      <span className="block tabular-nums text-[10px] font-bold text-accent-700">
                        0{index + 1}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-ink-secondary">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
