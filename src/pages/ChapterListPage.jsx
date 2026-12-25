import { Link, useParams } from 'react-router-dom';
import { getSubjectById, SAMPLE_NOTICE } from '../data/learningData.js';
import { Container } from '../components/common/Container.jsx';
import { Button } from '../components/common/Button.jsx';
import { Icon } from '../components/common/Icons.jsx';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function ChapterListPage() {
  const { subjectId } = useParams();
  const subject = getSubjectById(subjectId);

  if (!subject) {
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
          <span className="font-medium text-ink">{subject.name}</span>
        </nav>

        <SectionHeading
          align="left"
          eyebrow="Sample Content"
          title={`${subject.name} Chapters`}
          description={subject.description}
        />

        <p className="mt-6 rounded-xl border border-accent-200 bg-accent-50 px-4 py-2.5 text-xs font-medium text-accent-700 dark:text-accent-300 sm:text-sm">
          {SAMPLE_NOTICE}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {subject.chapters.map((chapter, index) => (
            <Link
              key={chapter.id}
              to={`/subjects/${subject.id}/chapters/${chapter.id}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 font-display text-xs font-bold tabular-nums text-white">
                  0{index + 1}
                </span>
                <span className="inline-flex rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                  Sample content
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-ink">
                {chapter.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {chapter.summary}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-brand-700 dark:text-brand-300">
                <span className="text-ink-muted">{chapter.topics.length} topics</span>
                <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                  Open overview
                  <Icon name="arrowRight" className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Button to="/subjects" variant="secondary" size="md">
            <Icon name="arrowLeft" className="h-4 w-4" />
            Back to Subjects
          </Button>
        </div>
      </Container>
    </section>
  );
}
