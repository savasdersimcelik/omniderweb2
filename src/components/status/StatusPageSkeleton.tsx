import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/card";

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
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="gap-0 py-0 ring-border/15">
                <CardContent className="flex flex-col gap-3 px-5 py-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-4 w-40 animate-pulse rounded bg-muted" />
                    <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
                  </div>
                  <div className="h-3 w-48 animate-pulse rounded bg-muted" />
                  <div className="h-7 w-full animate-pulse rounded bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
