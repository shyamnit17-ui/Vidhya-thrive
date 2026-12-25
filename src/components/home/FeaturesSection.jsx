import { FEATURES } from '../../utils/constants.js';
import { cn } from '../../utils/cn.js';
import { Container } from '../common/Container.jsx';
import { Icon } from '../common/Icons.jsx';
import { SectionHeading } from '../common/SectionHeading.jsx';

const ACCENT_CLASSES = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100 dark:text-brand-300',
  accent: 'bg-accent-50 text-accent-700 ring-accent-100 dark:text-accent-300',
  growth: 'bg-growth-50 text-growth-700 ring-growth-100 dark:text-growth-200',
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-canvas py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Platform Features"
          title="Everything needed to study with intention"
          description="Thoughtfully structured workflows designed to keep JEE and NEET preparation focused, measurable, and calm from day one."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={cn(
                    'inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1',
                    ACCENT_CLASSES[feature.accent] || ACCENT_CLASSES.brand
                  )}
                >
                  <Icon name={feature.icon} className="h-6 w-6" />
                </div>
                {feature.status && (
                  <span className="inline-flex items-center rounded-full border border-accent-200 bg-accent-50 px-2.5 py-0.5 text-[11px] font-semibold text-accent-700 dark:text-accent-300">
                    {feature.status}
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-ink">
                {feature.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
