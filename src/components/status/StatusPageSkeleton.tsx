import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/card";

export function StatusPageSkeleton() {
  return (
    <>
      <section className="status-hero" aria-hidden>
        <Container className="status-hero__inner">
          <div className="h-3 w-16 animate-pulse rounded bg-muted" />
          <div className="h-9 w-52 max-w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-full max-w-md animate-pulse rounded bg-muted" />
        </Container>
      </section>
      <section className="status-section">
        <Container>
          <div className="status-section__inner">
            <div className="h-16 w-full animate-pulse rounded bg-muted" />
            <div className="h-3 w-40 animate-pulse rounded bg-muted" />
            <Card className="gap-0 py-0" aria-hidden>
              <div className="monitor-columns monitor-columns--header h-10" />
              <ul>{Array.from({ length: 8 }, (_, index) => (
                <li key={index} className="monitor-columns monitor-row">
                  <div className="my-3 h-4 w-28 animate-pulse rounded bg-muted md:my-0" />
                  <div className="hidden h-5 w-16 animate-pulse rounded-full bg-muted md:block" />
                  <div className="h-4 animate-pulse rounded bg-muted" />
                  {[0, 1].map((key) => <div key={key} className="hidden h-3 w-12 justify-self-end animate-pulse rounded bg-muted md:block" />)}
                </li>
              ))}</ul>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
