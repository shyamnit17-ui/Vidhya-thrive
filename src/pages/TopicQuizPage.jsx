import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getTopicByIds, SAMPLE_NOTICE } from '../data/learningData.js';
import { getQuizByTopicIds } from '../data/quizData.js';
import { cn } from '../utils/cn.js';
import { Container } from '../components/common/Container.jsx';
import { Button } from '../components/common/Button.jsx';
import { Icon } from '../components/common/Icons.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function TopicQuizPage() {
  const { subjectId, chapterId, topicId } = useParams();
  const { subject, chapter, topic } = getTopicByIds(subjectId, chapterId, topicId);
  const quiz = getQuizByTopicIds(subjectId, chapterId, topicId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuestions, setSubmittedQuestions] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  if (!subject || !chapter || !topic || !quiz) {
    return <NotFoundPage />;
  }

  const questions = quiz.questions;
  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const isLocked = Boolean(submittedQuestions[currentQuestion.id]);
  const isCorrect = isLocked && selectedOption === currentQuestion.correctIndex;
  const topicUrl = `/subjects/${subject.id}/chapters/${chapter.id}/topics/${topic.id}`;

  const submittedCount = Object.keys(submittedQuestions).length;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);

  const handleSelectOption = (optionIndex) => {
    if (isLocked) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleSubmitCurrent = () => {
    if (selectedOption === undefined || isLocked) return;
    setSubmittedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: true,
    }));
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setIsFinished(false);
  };

  // Summary counts — only submitted answers count as attempted.
  const results = questions.reduce(
    (acc, q) => {
      const answered = Boolean(submittedQuestions[q.id]);
      if (!answered) {
        acc.unattempted += 1;
      } else {
        acc.attempted += 1;
        if (selectedAnswers[q.id] === q.correctIndex) {
          acc.correct += 1;
        } else {
          acc.incorrect += 1;
        }
      }
      return acc;
    },
    { total, attempted: 0, correct: 0, incorrect: 0, unattempted: 0 }
  );

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted"
        >
          <Link to="/subjects" className="hover:text-brand-700 dark:hover:text-brand-300">
            Subjects
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/subjects/${subject.id}`}
            className="hover:text-brand-700 dark:hover:text-brand-300"
          >
            {subject.name}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={topicUrl}
            className="hover:text-brand-700 dark:hover:text-brand-300"
          >
            {topic.title}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-ink">Quiz</span>
        </nav>

        <header>
          <span className="inline-flex items-center rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 dark:text-accent-300">
            Sample content
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-950 dark:text-ink sm:text-3xl">
            {quiz.title}
          </h1>
          <p className="mt-2 text-xs font-medium text-ink-muted sm:text-sm">
            {SAMPLE_NOTICE} Answers are checked client-side for preview only.
          </p>
        </header>

        {!isFinished ? (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            {/* Progress Indicator */}
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-ink-muted sm:text-sm">
              <span className="text-ink">
                Question {currentIndex + 1} of {total}
              </span>
              <span className="tabular-nums">
                {submittedCount} of {total} submitted
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-brand-700 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question */}
            <h2 className="mt-6 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div
              role="radiogroup"
              aria-label={`Options for question ${currentIndex + 1}`}
              className="mt-5 space-y-3"
            >
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedOption === optionIndex;
                const isRightOption = optionIndex === currentQuestion.correctIndex;

                let stateClasses =
                  'border-line bg-canvas text-ink hover:border-brand-300 hover:bg-brand-50/60';
                if (isLocked) {
                  if (isRightOption) {
                    stateClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (isSelected) {
                    stateClasses =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/50 dark:text-rose-200';
                  } else {
                    stateClasses = 'border-line bg-canvas text-ink-muted opacity-75';
                  }
                } else if (isSelected) {
                  stateClasses =
                    'border-brand-600 bg-brand-50 text-brand-950 ring-1 ring-brand-600 dark:border-brand-400 dark:text-ink dark:ring-brand-400';
                }

                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isLocked}
                    onClick={() => handleSelectOption(optionIndex)}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all sm:text-base',
                      isLocked ? 'cursor-default' : 'cursor-pointer',
                      stateClasses
                    )}
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/25 font-display text-xs font-bold">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="flex-1">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Submit & Feedback */}
            <div className="mt-6">
              {!isLocked ? (
                <Button
                  variant="primary"
                  size="md"
                  disabled={selectedOption === undefined}
                  onClick={handleSubmitCurrent}
                >
                  Submit Answer
                </Button>
              ) : (
                <div
                  role="status"
                  className={cn(
                    'rounded-xl border p-4 text-sm leading-relaxed sm:p-5',
                    isCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/40 dark:text-rose-100'
                  )}
                >
                  <p className="font-display font-bold">
                    {isCorrect ? 'Correct answer!' : 'Incorrect answer'}
                  </p>
                  <p className="mt-1.5">{currentQuestion.explanation}</p>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <Button
                variant="secondary"
                size="md"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => prev - 1)}
              >
                <Icon name="arrowLeft" className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex flex-wrap items-center gap-2.5">
                {currentIndex < total - 1 && (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setCurrentIndex((prev) => prev + 1)}
                  >
                    Next
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant={currentIndex === total - 1 ? 'primary' : 'ghost'}
                  size="md"
                  onClick={() => setIsFinished(true)}
                >
                  Finish
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* Summary Counts */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                { label: 'Total', value: results.total, tone: 'text-ink' },
                { label: 'Attempted', value: results.attempted, tone: 'text-brand-700 dark:text-brand-300' },
                { label: 'Correct', value: results.correct, tone: 'text-emerald-700 dark:text-emerald-300' },
                { label: 'Incorrect', value: results.incorrect, tone: 'text-rose-700 dark:text-rose-300' },
                { label: 'Unattempted', value: results.unattempted, tone: 'text-ink-muted' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-line bg-surface p-4 text-center"
                >
                  <p className={cn('font-display text-2xl font-extrabold tabular-nums', stat.tone)}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Question Review */}
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-ink">
                Answer Review
              </h2>
              {questions.map((q, index) => {
                const answered = Boolean(submittedQuestions[q.id]);
                const chosenIdx = answered ? selectedAnswers[q.id] : undefined;
                const right = answered && chosenIdx === q.correctIndex;

                return (
                  <article
                    key={q.id}
                    className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Question {index + 1}
                      </span>
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          !answered
                            ? 'bg-surface-muted text-ink-muted'
                            : right
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        )}
                      >
                        {!answered ? 'Unattempted' : right ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>

                    <p className="mt-2 font-display text-base font-bold text-ink">
                      {q.question}
                    </p>

                    <div className="mt-4 space-y-2 text-sm">
                      <p className="text-ink-secondary">
                        <span className="font-semibold text-ink">Your answer: </span>
                        {answered ? q.options[chosenIdx] : 'Not attempted'}
                      </p>
                      <p className="text-emerald-700 dark:text-emerald-300">
                        <span className="font-semibold">Correct answer: </span>
                        {q.options[q.correctIndex]}
                      </p>
                      <p className="rounded-xl bg-canvas p-3 text-ink-secondary">
                        <span className="font-semibold text-ink">Explanation: </span>
                        {q.explanation}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="md" onClick={handleRetry}>
                <Icon name="repeat" className="h-4 w-4" />
                Retry Quiz
              </Button>
              <Button to={topicUrl} variant="secondary" size="md">
                <Icon name="arrowLeft" className="h-4 w-4" />
                Back to Topic
              </Button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
