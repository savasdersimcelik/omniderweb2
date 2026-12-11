"use client";

import { useState } from "react";
import {
  CodeBlock,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from "@/components/reui/code-block/code-block";
import type { ApiGuideSnippet } from "@/components/resources/api-reference/endpoint-docs";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function RestApiGuide({
  paragraphs,
  snippets,
  copy,
  copied,
}: {
  paragraphs: string[];
  snippets: ApiGuideSnippet[];
  copy: string;
  copied: string;
}) {
  const [language, setLanguage] = useState(snippets[0]?.id ?? "python");
  const active = snippets.find((snippet) => snippet.id === language) ?? snippets[0];
  if (!active) return null;

  return (
    <div className="api-ref-snippets">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="api-ref-summary">
          {paragraph}
        </p>
      ))}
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
    </div>
  );
}
