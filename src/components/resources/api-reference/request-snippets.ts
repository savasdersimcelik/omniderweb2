const BASE_URL = "https://rest.omnider.com";

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

type HttpCall = {
  method: string;
  url: string;
  headers: { name: string; value: string }[];
  body: Json | string | null;
};

export type RequestSnippet = {
  id: string;
  label: string;
  language: string;
  code: string;
};

function parseBody(raw: string | null): Json | string | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Json;
  } catch {
    return raw;
  }
}

function parseHttpRequest(raw: string): HttpCall {
  const text = raw.replace(/\r\n/g, "\n").trim();
  const [head, ...rest] = text.split(/\n\n/);
  const lines = head.split("\n").filter((line) => line.length > 0);
  const [method = "GET", target = "/"] = lines[0].split(/\s+/, 2);
  const url = /^https?:\/\//.test(target)
    ? target
    : `${BASE_URL}${target.startsWith("/") ? target : `/${target}`}`;
  const headers = lines.slice(1).flatMap((line) => {
    const index = line.indexOf(":");
    if (index === -1) return [];
    return [{ name: line.slice(0, index).trim(), value: line.slice(index + 1).trim() }];
  });
  return {
    method: method.toUpperCase(),
    url,
    headers,
    body: parseBody(rest.join("\n\n").trim() || null),
  };
}

function pad(level: number, size: number) {
  return " ".repeat(level * size);
}

function printPython(value: Json, level: number): string {
  const here = pad(level, 4);
  const next = pad(level + 1, 4);
  if (value === null) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return `[\n${value.map((item) => `${next}${printPython(item, level + 1)}`).join(",\n")},\n${here}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";
  return `{\n${entries
    .map(([key, item]) => `${next}${JSON.stringify(key)}: ${printPython(item, level + 1)}`)
    .join(",\n")},\n${here}}`;
}

function printJs(value: Json, level: number): string {
  const here = pad(level, 2);
  const next = pad(level + 1, 2);
  if (value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return `[\n${value.map((item) => `${next}${printJs(item, level + 1)}`).join(",\n")},\n${here}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";
  return `{\n${entries
    .map(([key, item]) => {
      const name = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
      return `${next}${name}: ${printJs(item, level + 1)}`;
    })
    .join(",\n")},\n${here}}`;
}

function printPhp(value: Json, level: number): string {
  const here = pad(level, 4);
  const next = pad(level + 1, 4);
  if (value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return `[\n${value.map((item) => `${next}${printPhp(item, level + 1)}`).join(",\n")},\n${here}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return "[]";
  return `[\n${entries
    .map(([key, item]) => `${next}${JSON.stringify(key)} => ${printPhp(item, level + 1)}`)
    .join(",\n")},\n${here}]`;
}

function printRuby(value: Json, level: number): string {
  const here = pad(level, 2);
  const next = pad(level + 1, 2);
  if (value === null) return "nil";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return `[\n${value.map((item) => `${next}${printRuby(item, level + 1)}`).join(",\n")},\n${here}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";
  return `{\n${entries
    .map(([key, item]) => `${next}${JSON.stringify(key)} => ${printRuby(item, level + 1)}`)
    .join(",\n")},\n${here}}`;
}

function jsonText(value: Json) {
  return JSON.stringify(value, null, 2);
}

function indentBlock(text: string, spaces: number) {
  const prefix = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line, index) => (index === 0 || line.length === 0 ? line : `${prefix}${line}`))
    .join("\n");
}

function indentAll(text: string, spaces: number) {
  const prefix = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.length === 0 ? line : `${prefix}${line}`))
    .join("\n");
}

function withoutContentType(headers: HttpCall["headers"]) {
  return headers.filter((header) => header.name.toLowerCase() !== "content-type");
}

function python(call: HttpCall) {
  const method = call.method.toLowerCase();
  const known = ["get", "post", "put", "patch", "delete"].includes(method);
  const args = [
    known ? JSON.stringify(call.url) : `${JSON.stringify(call.method)}, ${JSON.stringify(call.url)}`,
  ];
  const headers = call.body !== null && typeof call.body !== "string" ? withoutContentType(call.headers) : call.headers;
  if (headers.length > 0) {
    args.push(
      indentBlock(
        `headers=${printPython(Object.fromEntries(headers.map((header) => [header.name, header.value])), 0)}`,
        4,
      ),
    );
  }
  if (call.body !== null && typeof call.body !== "string") {
    args.push(indentBlock(`json=${printPython(call.body, 0)}`, 4));
  } else if (typeof call.body === "string") {
    args.push(`data=${JSON.stringify(call.body)}`);
  }
  const callName = known ? method : "request";
  return `import requests

response = requests.${callName}(
${args.map((arg) => `    ${arg},`).join("\n")}
)
print(response.json())
`;
}

function typescript(call: HttpCall) {
  const fields = [`method: ${JSON.stringify(call.method)}`];
  if (call.headers.length > 0) {
    fields.push(
      indentBlock(
        `headers: ${printJs(Object.fromEntries(call.headers.map((header) => [header.name, header.value])), 0)}`,
        2,
      ),
    );
  }
  if (call.body !== null && typeof call.body !== "string") {
    fields.push(indentBlock(`body: JSON.stringify(${printJs(call.body, 0)})`, 2));
  } else if (typeof call.body === "string") {
    fields.push(`body: ${JSON.stringify(call.body)}`);
  }
  return `const response = await fetch(${JSON.stringify(call.url)}, {
${fields.map((field) => `  ${field},`).join("\n")}
})

const data = await response.json()
console.log(data)
`;
}

function go(call: HttpCall) {
  const methodConst: Record<string, string> = {
    GET: "http.MethodGet",
    POST: "http.MethodPost",
    PUT: "http.MethodPut",
    PATCH: "http.MethodPatch",
    DELETE: "http.MethodDelete",
  };
  const method = methodConst[call.method] ?? JSON.stringify(call.method);
  const imports = ["fmt", "net/http"];
  const lines = ["func main() {"];
  if (call.body !== null) {
    imports.unshift("bytes");
    const body = typeof call.body === "string" ? call.body : jsonText(call.body);
    lines.push(`\tbody := []byte(\`${body}\`)`);
    lines.push(`\treq, err := http.NewRequest(${method}, ${JSON.stringify(call.url)}, bytes.NewReader(body))`);
  } else {
    lines.push(`\treq, err := http.NewRequest(${method}, ${JSON.stringify(call.url)}, nil)`);
  }
  lines.push("\tif err != nil {", "\t\tpanic(err)", "\t}");
  for (const header of call.headers) {
    lines.push(`\treq.Header.Set(${JSON.stringify(header.name)}, ${JSON.stringify(header.value)})`);
  }
  lines.push(
    "\tresp, err := http.DefaultClient.Do(req)",
    "\tif err != nil {",
    "\t\tpanic(err)",
    "\t}",
    "\tdefer resp.Body.Close()",
    "\tfmt.Println(resp.Status)",
    "}",
  );
  return `package main

import (
${imports.map((name) => `\t${JSON.stringify(name)}`).join("\n")}
)

${lines.join("\n")}
`;
}

function java(call: HttpCall) {
  const hasBody = call.body !== null;
  const body = !hasBody ? "" : typeof call.body === "string" ? call.body : jsonText(call.body);
  const publisher =
    call.method === "GET" || !hasBody
      ? `.${call.method}()`
      : `.${call.method}(HttpRequest.BodyPublishers.ofString(body))`;
  const headerLines = call.headers
    .map((header) => `        .header(${JSON.stringify(header.name)}, ${JSON.stringify(header.value)})`)
    .join("\n");
  return `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class Main {
    public static void main(String[] args) throws Exception {
${hasBody ? `        String body = """\n${indentAll(body, 8)}\n        """;\n` : ""}        HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(${JSON.stringify(call.url)}))
${headerLines}
        ${publisher}
        .build();
        HttpResponse<String> response = HttpClient.newHttpClient()
        .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}
`;
}

function csharp(call: HttpCall) {
  const method = `HttpMethod.${call.method[0]}${call.method.slice(1).toLowerCase()}`;
  const contentType = call.headers.find((header) => header.name.toLowerCase() === "content-type")?.value;
  const headers = withoutContentType(call.headers);
  const hasBody = call.body !== null;
  const body = !hasBody ? "" : typeof call.body === "string" ? call.body : jsonText(call.body);
  const lines = [
    "using System.Net.Http;",
    "using System.Text;",
    "",
    "var client = new HttpClient();",
    `var request = new HttpRequestMessage(${method}, ${JSON.stringify(call.url)});`,
  ];
  for (const header of headers) {
    lines.push(`request.Headers.TryAddWithoutValidation(${JSON.stringify(header.name)}, ${JSON.stringify(header.value)});`);
  }
  if (hasBody) {
    lines.push(`var body = """`, body, `""";`);
    lines.push(
      `request.Content = new StringContent(body, Encoding.UTF8, ${JSON.stringify(contentType ?? "application/json")});`,
    );
  }
  lines.push("var response = await client.SendAsync(request);");
  lines.push("Console.WriteLine(await response.Content.ReadAsStringAsync());");
  return `${lines.join("\n")}\n`;
}

function ruby(call: HttpCall) {
  const klass = `Net::HTTP::${call.method[0]}${call.method.slice(1).toLowerCase()}`;
  const lines = [
    `require "net/http"`,
    `require "json"`,
    "",
    `uri = URI(${JSON.stringify(call.url)})`,
    `request = ${klass}.new(uri)`,
  ];
  for (const header of call.headers) {
    lines.push(`request[${JSON.stringify(header.name)}] = ${JSON.stringify(header.value)}`);
  }
  if (call.body !== null && typeof call.body !== "string") {
    lines.push(`${indentBlock(`request.body = ${printRuby(call.body, 0)}.to_json`, 0)}`);
  } else if (typeof call.body === "string") {
    lines.push(`request.body = ${JSON.stringify(call.body)}`);
  }
  lines.push(
    "",
    `response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|`,
    `  http.request(request)`,
    `end`,
    `puts response.body`,
  );
  return `${lines.join("\n")}\n`;
}

function php(call: HttpCall) {
  const headers = call.headers.map((header) => `${JSON.stringify(`${header.name}: ${header.value}`)}`);
  const options = [
    `CURLOPT_CUSTOMREQUEST => ${JSON.stringify(call.method)}`,
    headers.length > 0 ? `CURLOPT_HTTPHEADER => [\n        ${headers.join(",\n        ")},\n    ]` : "",
    call.body !== null && typeof call.body !== "string"
      ? indentBlock(`CURLOPT_POSTFIELDS => json_encode(${printPhp(call.body, 0)})`, 4)
      : typeof call.body === "string"
        ? `CURLOPT_POSTFIELDS => ${JSON.stringify(call.body)}`
        : "",
    "CURLOPT_RETURNTRANSFER => true",
  ].filter(Boolean);
  return `<?php

$ch = curl_init(${JSON.stringify(call.url)});
curl_setopt_array($ch, [
    ${options.join(",\n    ")},
]);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
`;
}

function rust(call: HttpCall) {
  const verb = call.method.toLowerCase();
  const known = ["get", "post", "put", "patch", "delete"].includes(verb);
  const headers = call.body !== null && typeof call.body !== "string" ? withoutContentType(call.headers) : call.headers;
  const chain = [
    known ? `.${verb}(${JSON.stringify(call.url)})` : `.request(${JSON.stringify(call.method)}, ${JSON.stringify(call.url)})`,
    ...headers.map((header) => `.header(${JSON.stringify(header.name)}, ${JSON.stringify(header.value)})`),
  ];
  if (call.body !== null && typeof call.body !== "string") {
    chain.push(`.json(&serde_json::json!(${jsonText(call.body)}))`);
  } else if (typeof call.body === "string") {
    chain.push(`.body(${JSON.stringify(call.body)})`);
  }
  return `#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = reqwest::Client::new();
    let response = client
        ${chain.join("\n        ")}
        .send()
        .await?;
    println!("{}", response.text().await?);
    Ok(())
}
`;
}

export function requestSnippets(raw: string): RequestSnippet[] {
  const call = parseHttpRequest(raw);
  return [
    { id: "python", label: "Python", language: "python", code: python(call) },
    { id: "typescript", label: "TypeScript", language: "typescript", code: typescript(call) },
    { id: "go", label: "Go", language: "go", code: go(call) },
    { id: "java", label: "Java", language: "java", code: java(call) },
    { id: "csharp", label: "C#", language: "csharp", code: csharp(call) },
    { id: "ruby", label: "Ruby", language: "ruby", code: ruby(call) },
    { id: "php", label: "PHP", language: "php", code: php(call) },
    { id: "rust", label: "Rust", language: "rust", code: rust(call) },
  ];
}
