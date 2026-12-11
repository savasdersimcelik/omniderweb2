"use client";

import { useState } from "react";
import {
  CodeBlock,
  CodeBlockCopyButton,
  CodeBlockExpandButton,
  CodeBlockHeader,
  CodeBlockLanguage,
  CodeBlockTitle,
  useCodeBlockConfig,
} from "@/components/reui/code-block/code-block";
import { requestSnippets } from "@/components/resources/api-reference/request-snippets";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Sample = {
  title: string;
  request: string;
  response: string;
};

function sampleLanguage(source: string) {
  const trimmed = source.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return "json";
  return "http";
}

function ExpandLabel({ more, less }: { more: string; less: string }) {
  const { expanded } = useCodeBlockConfig("ExpandLabel");
  return (
    <CodeBlockExpandButton>{expanded ? less : more}</CodeBlockExpandButton>
  );
}

function SampleBlock({
  code,
  title,
  copy,
  copied,
  showMore,
  showLess,
}: {
  code: string;
  title: string;
  copy: string;
  copied: string;
  showMore: string;
  showLess: string;
}) {
  return (
    <CodeBlock
      className="min-w-0"
      code={code}
      language={sampleLanguage(code)}
      label={title}
      maxLines={16}
    >
      <CodeBlockHeader>
        <CodeBlockTitle>{title}</CodeBlockTitle>
        <CodeBlockLanguage />
        <CodeBlockCopyButton
          className="ml-auto"
          labels={{ copy, copied }}
        />
      </CodeBlockHeader>
      <ExpandLabel more={showMore} less={showLess} />
    </CodeBlock>
  );
}

function LanguageExamples({
  request,
  copy,
  copied,
}: {
  request: string;
  copy: string;
  copied: string;
}) {
  const snippets = requestSnippets(request);
  const [language, setLanguage] = useState(snippets[0].id);
  const active = snippets.find((snippet) => snippet.id === language) ?? snippets[0];

  return (
    <Tabs value={language} onValueChange={setLanguage} className="min-w-0">
      <div className="dark min-w-0">
        <CodeBlock
          className="min-w-0"
          code={active.code}
          language={active.language}
          label={active.label}
          showLineNumbers
        >
          <CodeBlockHeader className="min-w-0">
            <TabsList variant="line" className="min-w-0 flex-1 justify-start overflow-x-auto">
              {snippets.map((snippet) => (
                <TabsTrigger key={snippet.id} value={snippet.id}>
                  {snippet.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <CodeBlockCopyButton
              className="ml-auto shrink-0"
              labels={{ copy, copied }}
            />
          </CodeBlockHeader>
        </CodeBlock>
      </div>
    </Tabs>
  );
}

export function RestApiSamples({
  samples,
  requestLabel,
  responseLabel,
  snippetsTitle,
  copy,
  copied,
  showMore,
  showLess,
}: {
  samples: Sample[];
  requestLabel: string;
  responseLabel: string;
  snippetsTitle: string;
  copy: string;
  copied: string;
  showMore: string;
  showLess: string;
}) {
  return (
    <>
      <div className="api-ref-samples">
        {samples.map((sample) => (
          <div key={sample.title} className="api-ref-sample">
            <p className="api-ref-sample__title">{sample.title}</p>
            <div className="api-ref-sample__pair">
              <SampleBlock
                code={sample.request}
                title={requestLabel}
                copy={copy}
                copied={copied}
                showMore={showMore}
                showLess={showLess}
              />
              <SampleBlock
                code={sample.response}
                title={responseLabel}
                copy={copy}
                copied={copied}
                showMore={showMore}
                showLess={showLess}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="api-ref-snippets">
        <p className="api-ref-sample__title">{snippetsTitle}</p>
        {samples.map((sample) => (
          <div key={sample.title} className="api-ref-sample">
            {samples.length > 1 ? (
              <p className="api-ref-sample__title">{sample.title}</p>
            ) : null}
            <LanguageExamples request={sample.request} copy={copy} copied={copied} />
          </div>
        ))}
      </div>
    </>
  );
}
