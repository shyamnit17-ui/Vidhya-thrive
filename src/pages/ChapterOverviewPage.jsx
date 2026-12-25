import { Link, useParams } from 'react-router-dom';
import { getChapterByIds, SAMPLE_NOTICE } from '../data/learningData.js';
import { Container } from '../components/common/Container.jsx';
import { Button } from '../components/common/Button.jsx';
import { Icon } from '../components/common/Icons.jsx';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function ChapterOverviewPage() {
  const { subjectId, chapterId } = useParams();
  const { subject, chapter } = getChapterByIds(subjectId, chapterId);

  if (!subject || !chapter) {
    return <NotFoundPage />;
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          <Link to="/subjects" className="hover:text-brand-700 dark:hover:text-brand-300">
            Subjects
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${subject.id}`} className="hover:text-brand-700 dark:hover:text-brand-300">
            {subject.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-ink">{chapter.title}</span>
        </nav>

        <SectionHeading
          align="left"
          eyebrow={`${subject.name} · Sample Content`}
          title={chapter.title}
          description={chapter.summary}
        />

        <p className="mt-6 rounded-xl border border-accent-200 bg-accent-50 px-4 py-2.5 text-xs font-medium text-accent-700 dark:text-accent-300 sm:text-sm">
          {SAMPLE_NOTICE}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Objectives */}
          <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-5 sm:p-7">
            <h2 className="font-display text-lg font-bold text-ink">
              Chapter Focus
            </h2>
            <ul className="mt-4 space-y-3">
              {chapter.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-growth-100 text-growth-700 dark:text-growth-200">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          {/* Topics List */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-ink">
              Revision Topics ({chapter.topics.length})
            </h2>
            {chapter.topics.map((topic, index) => (
              <Link
                key={topic.id}
                to={`/subjects/${subject.id}/chapters/${chapter.id}/topics/${topic.id}`}
                className="group flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 font-display text-xs font-bold tabular-nums text-brand-700 ring-1 ring-brand-100 dark:text-brand-300">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{topic.summary}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 self-end text-xs font-semibold text-brand-700 dark:text-brand-300 sm:self-center">
                  Revise
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button to={`/subjects/${subject.id}`} variant="secondary" size="md">
            <Icon name="arrowLeft" className="h-4 w-4" />
            Back to {subject.name}
          </Button>
          {chapter.topics[0] && (
            <Button
              to={`/subjects/${subject.id}/chapters/${chapter.id}/topics/${chapter.topics[0].id}`}
              variant="primary"
              size="md"
            >
              Start First Topic
              <Icon name="arrowRight" className="h-4 w-4" />
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
