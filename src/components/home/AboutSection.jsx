import { ABOUT_PILLARS } from '../../utils/constants.js';
import { Container } from '../common/Container.jsx';
import { SectionHeading } from '../common/SectionHeading.jsx';

const AUDIENCE_STAGES = [
  {
    label: 'Class 11',
    detail: 'Build rock-solid basics early without overwhelm.',
  },
  {
    label: 'Class 12',
    detail: 'Balance board readiness alongside competitive drills.',
  },
  {
    label: 'Droppers',
    detail: 'Target high-impact gaps with disciplined revision.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-y border-line bg-surface py-16 sm:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="About Vidhya Thrive"
              title="Built for deep learning, not exam noise"
              description="Preparing for JEE or NEET demands months of steady effort. Most students don't lack motivation—they lack a calm, well-structured space that helps them understand concepts, practice deliberately, and revise on time."
            />

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {AUDIENCE_STAGES.map((stage) => (
                <div
                  key={stage.label}
                  className="rounded-xl border border-line bg-canvas px-4 py-3.5"
                >
                  <p className="font-display text-sm font-bold text-brand-800 dark:text-brand-300">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Pillars */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {ABOUT_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.id}
                  className="flex flex-col gap-4 rounded-2xl border border-line bg-canvas p-6 sm:flex-row sm:items-start sm:p-7"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 font-display text-sm font-bold tabular-nums text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-growth-200 bg-growth-50/70 p-6">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-growth-700 dark:text-growth-200">
                What comes next
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                This frontend foundation sets up our design system and scalable
                architecture. Interactive study modules, practice banks, and
                personalized progress tracking will be connected progressively in
                upcoming phases.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
