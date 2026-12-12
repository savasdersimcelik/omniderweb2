import { ChevronDown } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { API_DOCS } from "@/components/resources/api-reference/endpoint-docs";
import { RestApiGuide } from "@/components/resources/api-reference/RestApiGuide";
import { RestApiSamples } from "@/components/resources/api-reference/RestApiSamples";
import {
  API_ENDPOINT_GROUPS,
  sectionHasEndpoint,
  type ApiEndpoint,
  type ApiSection,
} from "@/components/resources/api-reference/endpoints";
import { Container } from "@/components/layout/Container";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import "./api-reference.css";

const METHOD_BADGE = {
  GET: "success-light",
  POST: "info-light",
  PUT: "warning-light",
  PATCH: "warning-light",
  DELETE: "destructive-light",
} as const;

const SAMPLE_PHONE = {
  tr: "905551112233",
  en: "15125550148",
} as const;

function localizeSample(source: string, locale: Locale) {
  if (locale === "tr") return source;
  return source
    .replaceAll(`+${SAMPLE_PHONE.tr}`, `+${SAMPLE_PHONE.en}`)
    .replaceAll(SAMPLE_PHONE.tr, SAMPLE_PHONE.en);
}

function findInSections(sections: ApiSection[] | undefined, id: string): ApiEndpoint | undefined {
  for (const section of sections ?? []) {
    const match = section.endpoints.find((endpoint) => endpoint.id === id);
    if (match) return match;
    const nested = findInSections(section.sections, id);
    if (nested) return nested;
  }
  return undefined;
}

function findEndpoint(id: string | undefined): {
  endpoint: ApiEndpoint;
  groupId: string;
} {
  const fallback = {
    endpoint: API_ENDPOINT_GROUPS[0].endpoints[0],
    groupId: API_ENDPOINT_GROUPS[0].id,
  };
  if (!id) return fallback;
  for (const group of API_ENDPOINT_GROUPS) {
    const match =
      group.endpoints.find((endpoint) => endpoint.id === id) ??
      findInSections(group.sections, id);
    if (match) return { endpoint: match, groupId: group.id };
  }
  return fallback;
}

function RailItems({
  endpoints,
  sections,
  locale,
  selectedId,
  groupId,
}: {
  endpoints: ApiEndpoint[];
  sections?: ApiSection[];
  locale: Locale;
  selectedId: string;
  groupId: string;
}) {
  return (
    <>
      {endpoints.map((endpoint) => {
        const current = endpoint.id === selectedId;
        return (
          <li key={endpoint.id}>
            <Link
              href={`/api-reference/rest?endpoint=${endpoint.id}&group=${groupId}`}
              scroll={false}
              className="api-ref-endpoint"
              aria-current={current ? "location" : undefined}
            >
              <span className="api-ref-endpoint__method">{endpoint.method}</span>
              <span className="api-ref-endpoint__name">{endpoint.name[locale]}</span>
            </Link>
          </li>
        );
      })}
      {(sections ?? []).map((section) => (
        <li key={section.id}>
          <details
            className="api-ref-rail__nested"
            open={sectionHasEndpoint(section, selectedId)}
          >
            <summary className="api-ref-rail__subtoggle">
              <span>{section.title[locale]}</span>
              <ChevronDown className="api-ref-rail__chevron" aria-hidden />
            </summary>
            <ul className="api-ref-rail__list">
              <RailItems
                endpoints={section.endpoints}
                sections={section.sections}
                locale={locale}
                selectedId={selectedId}
                groupId={groupId}
              />
            </ul>
          </details>
        </li>
      ))}
    </>
  );
}

export async function RestApiPage({
  endpointId,
  categoryId,
}: {
  endpointId?: string;
  categoryId?: string;
}) {
  const t = await getTranslations("ApiReferencePage");
  const locale = ((await getLocale()) === "tr" ? "tr" : "en") as Locale;
  const { endpoint: selected, groupId } = findEndpoint(endpointId);
  const activeGroup =
    API_ENDPOINT_GROUPS.find((group) => group.id === categoryId) ??
    API_ENDPOINT_GROUPS.find((group) => group.id === groupId) ??
    API_ENDPOINT_GROUPS[0];
  const doc = API_DOCS[selected.id];

  return (
    <>
      <section className="api-ref-hero" aria-labelledby="rest-api-title">
        <Container className="api-ref-hero__inner">
          <Link href="/api-reference" className="api-ref-back">
            {t("back")}
          </Link>
          <Badge variant="primary-light" radius="full">
            {t("restEyebrow")}
          </Badge>
          <h1 id="rest-api-title" className="api-ref-hero__title">
            {t("restTitle")}
          </h1>
          <p className="api-ref-hero__desc">{t("restDescription")}</p>
        </Container>
      </section>

      <section className="api-ref-section" aria-labelledby="rest-endpoint-title">
        <Container>
          <div className="api-ref-explorer">
            <div className="api-ref-mobile">
              <details className="api-ref-mobile__picker">
                <summary className="api-ref-mobile__summary">
                  <span className="api-ref-mobile__label">{t("categoriesLabel")}</span>
                  <span className="api-ref-mobile__value">{activeGroup.title[locale]}</span>
                  <ChevronDown className="api-ref-rail__chevron" aria-hidden />
                </summary>
                <ul className="api-ref-mobile__cats">
                  {API_ENDPOINT_GROUPS.map((group) => (
                    <li key={group.id}>
                      <Link
                        href={`/api-reference/rest?endpoint=${selected.id}&group=${group.id}`}
                        scroll={false}
                        className="api-ref-mobile__cat"
                        aria-current={group.id === activeGroup.id ? "true" : undefined}
                      >
                        {group.title[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
              <ul className="api-ref-rail__list">
                <RailItems
                  endpoints={activeGroup.endpoints}
                  sections={activeGroup.sections}
                  locale={locale}
                  selectedId={selected.id}
                  groupId={activeGroup.id}
                />
              </ul>
            </div>
            <nav className="api-ref-rail" aria-label={t("restTitle")}>
              {API_ENDPOINT_GROUPS.map((group) => (
                <details
                  key={group.id}
                  className="api-ref-rail__group"
                  name="rest-api-groups"
                  open={group.id === activeGroup.id}
                >
                  <summary className="api-ref-rail__toggle">
                    <span>{group.title[locale]}</span>
                    <ChevronDown className="api-ref-rail__chevron" aria-hidden />
                  </summary>
                  <ul id={`rest-group-${group.id}`} className="api-ref-rail__list">
                    <RailItems
                      endpoints={group.endpoints}
                      sections={group.sections}
                      locale={locale}
                      selectedId={selected.id}
                      groupId={group.id}
                    />
                  </ul>
                </details>
              ))}
            </nav>

            <Card className="api-ref-detail">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={METHOD_BADGE[selected.method]}>
                    {selected.method}
                  </Badge>
                  {selected.scope ? (
                    <span className="api-ref-detail__scope">
                      {selected.scope}
                    </span>
                  ) : null}
                </div>
                <CardTitle>
                  <h2 id="rest-endpoint-title">{selected.name[locale]}</h2>
                </CardTitle>
                <CardDescription>{doc.description[locale]}</CardDescription>
              </CardHeader>
              <div className="api-ref-detail__body">
                <div className="api-ref-detail__facts">
                  <div>
                    <p className="api-ref-detail__label">{t("pathLabel")}</p>
                    <code>{selected.path}</code>
                  </div>
                  <div>
                    <p className="api-ref-detail__label">{t("baseLabel")}</p>
                    <code>https://rest.omnider.com</code>
                  </div>
                  <div>
                    <p className="api-ref-detail__label">{t("authLabel")}</p>
                    <code>
                      {doc.auth === "bearer"
                        ? "Authorization: Bearer <access_token>"
                        : t("authNone")}
                    </code>
                  </div>
                  {doc.contentType ? (
                    <div>
                      <p className="api-ref-detail__label">{t("contentTypeLabel")}</p>
                      <code>{doc.contentType}</code>
                    </div>
                  ) : null}
                  {selected.scope ? (
                    <div>
                      <p className="api-ref-detail__label">{t("scopeLabel")}</p>
                      <code>{selected.scope}</code>
                    </div>
                  ) : null}
                </div>

                <div className="api-ref-block">
                  <h3 id="rest-params-heading" className="api-ref-block__title">
                    {t("paramsTitle")}
                  </h3>
                  {doc.params.length === 0 ? (
                    <p className="api-ref-summary">{t("noParams")}</p>
                  ) : (
                    <Table
                      className="min-w-[44rem]"
                      aria-labelledby="rest-params-heading"
                    >
                      <TableHeader>
                        <TableRow>
                          <TableHead>{t("paramName")}</TableHead>
                          <TableHead>{t("paramWhere")}</TableHead>
                          <TableHead>{t("paramType")}</TableHead>
                          <TableHead>{t("paramNeed")}</TableHead>
                          <TableHead>{t("paramDescription")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {doc.params.map((item) => (
                          <TableRow key={`${item.where}-${item.name}`}>
                            <TableCell>
                              <code>{item.name}</code>
                            </TableCell>
                            <TableCell>
                              <Badge variant="primary-light">
                                {t(`where.${item.where}`)}
                              </Badge>
                            </TableCell>
                            <TableCell>{item.type}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  item.required ? "warning-light" : "info-light"
                                }
                              >
                                {item.required ? t("required") : t("optional")}
                              </Badge>
                            </TableCell>
                            <TableCell className="whitespace-normal align-top">
                              {item.description[locale]}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>

                <div className="api-ref-block">
                  <h3 id="rest-samples-heading" className="api-ref-block__title">
                    {t("samplesTitle")}
                  </h3>
                  <RestApiSamples
                    samples={doc.samples.map((sample) => ({
                      title: sample.title[locale],
                      request: localizeSample(sample.request, locale),
                      response: localizeSample(sample.response, locale),
                    }))}
                    requestLabel={t("requestLabel")}
                    responseLabel={t("responseLabel")}
                    snippetsTitle={t("snippetsTitle")}
                    copy={t("copy")}
                    copied={t("copied")}
                    showMore={t("showMore")}
                    showLess={t("showLess")}
                  />
                </div>

                {doc.guide ? (
                  <div className="api-ref-block">
                    <h3 className="api-ref-block__title">{doc.guide.title[locale]}</h3>
                    <RestApiGuide
                      paragraphs={doc.guide.paragraphs.map((item) => item[locale])}
                      snippets={doc.guide.snippets}
                      copy={t("copy")}
                      copied={t("copied")}
                    />
                  </div>
                ) : null}
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
