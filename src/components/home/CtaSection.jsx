import { APP_CONFIG } from '../../utils/constants.js';
import { Button } from '../common/Button.jsx';
import { Container } from '../common/Container.jsx';
import { Icon } from '../common/Icons.jsx';

export function CtaSection() {
  return (
    <section
      id="get-started"
      className="scroll-mt-20 bg-canvas py-16 sm:py-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-center shadow-card dark:border dark:border-line sm:px-12 sm:py-20">
          {/* Subtle decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-growth-600/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">
              Start Your Preparation Journey
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to build stronger JEE &amp; NEET fundamentals?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-brand-100 sm:text-lg">
              Explore how Vidhya Thrive structures concept clarity, daily practice,
              and calm revision cycles. Reach out to learn about upcoming releases
              and student cohorts.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href={`mailto:${APP_CONFIG.contactEmail}?subject=Vidhya%20Thrive%20Inquiry`}
                variant="accent"
                size="lg"
              >
                <Icon name="mail" className="h-4 w-4" />
                Get in Touch
              </Button>
              <Button to="/#hero" variant="outlineLight" size="lg">
                Review Exam Tracks
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
