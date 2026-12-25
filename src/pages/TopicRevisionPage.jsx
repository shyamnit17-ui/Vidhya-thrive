import { Link, useParams } from 'react-router-dom';
import { getTopicByIds, SAMPLE_NOTICE } from '../data/learningData.js';
import { hasQuizForTopic } from '../data/quizData.js';
import { Container } from '../components/common/Container.jsx';
import { Button } from '../components/common/Button.jsx';
import { Icon } from '../components/common/Icons.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function TopicRevisionPage() {
  const { subjectId, chapterId, topicId } = useParams();
  const { subject, chapter, topic, prevTopic, nextTopic } = getTopicByIds(
    subjectId,
    chapterId,
    topicId
  );

  if (!subject || !chapter || !topic) {
    return <NotFoundPage />;
  }

  const quizAvailable = hasQuizForTopic(subject.id, chapter.id, topic.id);
  const quizUrl = `/subjects/${subject.id}/chapters/${chapter.id}/topics/${topic.id}/quiz`;

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted"
        >
          <Link to="/subjects" className="hover:text-brand-700 dark:hover:text-brand-300">
            Subjects
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${subject.id}`} className="hover:text-brand-700 dark:hover:text-brand-300">
            {subject.name}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/subjects/${subject.id}/chapters/${chapter.id}`}
            className="hover:text-brand-700 dark:hover:text-brand-300"
          >
            {chapter.title}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-ink">{topic.title}</span>
        </nav>

        {/* Title Header */}
        <header>
          <span className="inline-flex items-center rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 dark:text-accent-300">
            Sample content
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-950 dark:text-ink sm:text-4xl">
            {topic.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            {topic.summary}
          </p>
        </header>

        <p className="mt-6 rounded-xl border border-accent-200 bg-accent-50 px-4 py-2.5 text-xs font-medium text-accent-700 dark:text-accent-300 sm:text-sm">
          {SAMPLE_NOTICE}
        </p>

        {/* Theory */}
        <article className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">Theory</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {topic.theory.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* Formulas */}
        <div className="mt-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">
            Key Formulas &amp; Relations
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {topic.formulas.map((formula) => (
              <div
                key={formula.label}
                className="rounded-xl border border-brand-100 bg-brand-50/70 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  {formula.label}
                </p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-brand-950 dark:text-ink sm:text-base">
                  {formula.expression}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Diagram & Video Placeholders */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-dashed border-line-strong bg-surface-muted/60 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Icon name="compass" className="h-4 w-4 text-brand-700 dark:text-brand-300" />
              Diagram Placeholder
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
              {topic.diagramPlaceholder}
            </p>
          </div>

          <div className="flex flex-col rounded-2xl border border-dashed border-line-strong bg-surface-muted/60 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Icon name="sparkles" className="h-4 w-4 text-growth-700 dark:text-growth-200" />
              Video Placeholder
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
              {topic.videoPlaceholder}
            </p>
          </div>
        </div>

        {/* Topic Quiz CTA */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-base font-bold text-ink">
              Topic Practice Quiz
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              {quizAvailable
                ? 'Practice this topic with 3 sample MCQs and instant explanations.'
                : 'Interactive quizzes will be added in an upcoming phase.'}
            </p>
          </div>
          {quizAvailable ? (
            <Button to={quizUrl} variant="primary" size="md">
              Start Quiz
              <Icon name="arrowRight" className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="secondary" size="md" disabled>
              Quiz coming soon
            </Button>
          )}
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Topic navigation"
          className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          {prevTopic ? (
            <Button
              to={`/subjects/${subject.id}/chapters/${chapter.id}/topics/${prevTopic.id}`}
              variant="secondary"
              size="md"
              className="justify-start whitespace-normal text-left"
            >
              <Icon name="arrowLeft" className="h-4 w-4 shrink-0" />
              Previous: {prevTopic.title}
            </Button>
          ) : (
            <Button
              to={`/subjects/${subject.id}/chapters/${chapter.id}`}
              variant="ghost"
              size="md"
              className="justify-start whitespace-normal text-left"
            >
              <Icon name="arrowLeft" className="h-4 w-4 shrink-0" />
              Chapter Overview
            </Button>
          )}

          {nextTopic && (
            <Button
              to={`/subjects/${subject.id}/chapters/${chapter.id}/topics/${nextTopic.id}`}
              variant="primary"
              size="md"
              className="justify-end whitespace-normal text-left sm:text-right"
            >
              Next: {nextTopic.title}
              <Icon name="arrowRight" className="h-4 w-4 shrink-0" />
            </Button>
          )}
        </nav>
      </Container>
    </section>
  );
}
