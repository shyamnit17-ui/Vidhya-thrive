import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { getSubjectsByTrack, SAMPLE_NOTICE } from '../data/learningData.js';
import { EXAM_TRACKS } from '../utils/constants.js';
import { cn } from '../utils/cn.js';
import { Container } from '../components/common/Container.jsx';
import { Icon } from '../components/common/Icons.jsx';
import { SectionHeading } from '../components/common/SectionHeading.jsx';

const ACCENT_CLASSES = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100 dark:text-brand-300',
  accent: 'bg-accent-50 text-accent-700 ring-accent-100 dark:text-accent-300',
  growth: 'bg-growth-50 text-growth-700 ring-growth-100 dark:bg-teal-900/50 dark:text-teal-300 dark:ring-teal-500/40',
};

export function SubjectsPage() {
  const { selectedTrack, setSelectedTrack } = useAppContext();
  const activeTrack = EXAM_TRACKS[selectedTrack] || EXAM_TRACKS.jee;
  const subjects = getSubjectsByTrack(activeTrack.id);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Sample Content"
            title={`${activeTrack.shortLabel} Subjects`}
            description="Choose a subject to browse its chapter list and short revision topics."
          />

          <div
            role="tablist"
            aria-label="Select exam track"
            className="inline-flex self-start rounded-xl border border-line bg-surface-muted p-1 sm:self-auto"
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
                    'rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer',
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

        <p className="mt-6 rounded-xl border border-accent-200 bg-accent-50 px-4 py-2.5 text-xs font-medium text-accent-700 dark:text-accent-300 sm:text-sm">
          {SAMPLE_NOTICE}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => {
            const topicCount = subject.chapters.reduce(
              (total, chapter) => total + chapter.topics.length,
              0
            );
            return (
              <Link
                key={subject.id}
                to={`/subjects/${subject.id}`}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      'inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1',
                      ACCENT_CLASSES[subject.accent] || ACCENT_CLASSES.brand
                    )}
                  >
                    <Icon name={subject.icon} className="h-6 w-6" />
                  </div>
                  <span className="inline-flex rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                    Sample content
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-ink">
                  {subject.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {subject.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-brand-700 dark:text-brand-300">
                  <span className="text-ink-muted">
                    {subject.chapters.length} chapter · {topicCount} topics
                  </span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                    View chapters
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
