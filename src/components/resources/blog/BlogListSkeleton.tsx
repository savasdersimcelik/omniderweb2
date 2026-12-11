import { Container } from "@/components/layout/Container";

function CardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <div
      className={
        featured
          ? "flex flex-col overflow-hidden rounded-xl ring-1 ring-border/15 sm:flex-row"
          : "flex h-full flex-col overflow-hidden rounded-xl ring-1 ring-border/15"
      }
    >
      <div
        className={
          featured
            ? "aspect-video animate-pulse bg-muted sm:aspect-auto sm:min-h-48 sm:w-[42%]"
            : "aspect-video animate-pulse bg-muted"
        }
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="h-3 w-40 animate-pulse rounded bg-muted" />
        <div className="h-5 w-[80%] animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-[66%] animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

function SidebarSkeleton() {
  return (
    <div className="flex flex-col gap-3 border border-border/40 bg-white p-5">
      <div className="h-3 w-24 animate-pulse rounded bg-muted" />
      <div className="h-4 w-40 animate-pulse rounded bg-muted" />
      <div className="mt-2 flex flex-col gap-2">
        <div className="h-9 w-full animate-pulse rounded bg-muted" />
        <div className="h-9 w-full animate-pulse rounded bg-muted" />
        <div className="h-9 w-full animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export function BlogListSkeleton() {
  return (
    <section className="blog-section bg-linear-to-b from-white via-slate-50/40 to-white">
      <Container>
        <div className="blog-layout">
          <aside className="blog-layout__aside">
            <SidebarSkeleton />
          </aside>
          <div className="blog-layout__main">
            <div className="blog-section__head">
              <div className="flex flex-col gap-2">
                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                <div className="h-6 w-48 animate-pulse rounded bg-muted" />
              </div>
            </div>
            <div className="blog-grid">
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function BlogPostSkeleton() {
  return (
    <article className="blog-page blog-post">
      <Container>
        <div className="mb-6 h-4 w-28 animate-pulse rounded bg-muted" />
        <div className="flex flex-col gap-3">
          <div className="h-3 w-56 animate-pulse rounded bg-muted" />
          <div className="h-10 w-full animate-pulse rounded bg-muted" />
          <div className="h-10 w-[75%] animate-pulse rounded bg-muted" />
          <div className="mt-2 h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-[83%] animate-pulse rounded bg-muted" />
        </div>
        <div className="blog-post__cover mt-7 animate-pulse bg-muted ring-1 ring-border/15" />
        <div className="mt-10 flex flex-col gap-3">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-[80%] animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-[66%] animate-pulse rounded bg-muted" />
        </div>
      </Container>
    </article>
  );
}
