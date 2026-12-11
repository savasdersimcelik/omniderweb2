import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import {
  CodeBlock,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/reui/code-block/code-block";
import { Container } from "@/components/layout/Container";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import "./api-rate-limits.css";

const RATE_LIMIT_EXAMPLE = `{
  "success": false,
  "message": "Rate limit exceeded. Please try again later.",
  "rateLimit": {
    "scope": "token",
    "limit": 60,
    "count": 61,
    "remaining": 0,
    "remainingMs": 42000,
    "windowMs": 60000,
    "profile": "write"
  }
}`;

const ROWS = [
  { id: "read", badge: "info-light" },
  { id: "write", badge: "warning-light" },
  { id: "dial", badge: "primary-light" },
  { id: "tenant", badge: "outline" },
  { id: "ip", badge: "outline" },
  { id: "oauth", badge: "outline" },
] as const;

const CLASSES = ["read", "write", "dial"] as const;
const SHARED = ["separate", "tenant", "ip", "concurrency", "oauth"] as const;

export async function ApiRateLimitsSection({
  sectionClassName,
}: {
  sectionClassName: string;
}) {
  const t = await getTranslations("ApiRateLimits");

  return (
    <section className={sectionClassName} aria-labelledby="api-rate-limits-title">
      <Container>
        <div className="rate-limits">
          <div className="rate-limits__intro">
            <h2 id="api-rate-limits-title" className="rate-limits__title">
              {t("title")}
            </h2>
            <p className="rate-limits__lead">{t("lead")}</p>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">{t("columns.scope")}</TableHead>
                <TableHead scope="col" className="text-right">
                  {t("columns.minute")}
                </TableHead>
                <TableHead scope="col" className="text-right">
                  {t("columns.burst")}
                </TableHead>
                <TableHead scope="col" className="text-right">
                  {t("columns.concurrent")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="whitespace-normal">
                    <div className="flex flex-col items-start gap-0.5">
                      <Badge variant={row.badge}>{t(`rows.${row.id}.label`)}</Badge>
                      <span className="rate-limits__hint">
                        {t(`rows.${row.id}.hint`)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {t(`rows.${row.id}.minute`)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {t(`rows.${row.id}.burst`)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {t(`rows.${row.id}.concurrent`)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="rate-limits__text">{t("caption")}</p>

          <div className="rate-limits__group">
            <h3 className="rate-limits__subtitle">{t("classesTitle")}</h3>
            <ul className="rate-limits__list">
              {CLASSES.map((id) => (
                <li key={id} className="rate-limits__text">
                  {t(`classes.${id}`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="rate-limits__group">
            <h3 className="rate-limits__subtitle">{t("sharedTitle")}</h3>
            <ul className="rate-limits__list">
              {SHARED.map((id) => (
                <li key={id} className="rate-limits__text">
                  {t(`shared.${id}`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="rate-limits__group">
            <h3 className="rate-limits__subtitle">{t("responseTitle")}</h3>
            <p className="rate-limits__text">{t("responseBody")}</p>
            <div className="dark min-w-0">
              <CodeBlock
                className="min-w-0"
                code={RATE_LIMIT_EXAMPLE}
                language="json"
                label={t("responseExampleLabel")}
              >
                <CodeBlockHeader className="min-w-0">
                  <CodeBlockTitle>{t("responseExampleLabel")}</CodeBlockTitle>
                  <CodeBlockCopyButton
                    className="ml-auto shrink-0"
                    labels={{ copy: t("copy"), copied: t("copied") }}
                  />
                </CodeBlockHeader>
              </CodeBlock>
            </div>
            <p className="rate-limits__text">{t("retryAfter")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
