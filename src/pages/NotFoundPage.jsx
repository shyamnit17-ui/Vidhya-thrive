import { Button } from '../components/common/Button.jsx';
import { Container } from '../components/common/Container.jsx';
import { Icon } from '../components/common/Icons.jsx';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-12rem)] items-center py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="inline-flex items-center rounded-full border border-accent-200 bg-accent-50 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-accent-700 dark:text-accent-300">
            Error 404
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tight text-brand-950 dark:text-ink sm:text-6xl">
            Page not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Let&apos;s get you back to your study hub.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/" variant="primary" size="lg">
              <Icon name="arrowLeft" className="h-4 w-4" />
              Back to Home
            </Button>
            <Button to="/#features" variant="secondary" size="lg">
              Explore Features
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
