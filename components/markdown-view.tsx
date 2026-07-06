import type { ReactNode } from "react";

type MarkdownViewProps = {
  content: string;
};

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string };

function parseMarkdown(content: string): Block[] {
  const lines = content.split(/\r?\n/);
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const trimmed = lines[index].trim();

    if (!trimmed) {
      index++;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      index++;

      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        codeLines.push(lines[index]);
        index++;
      }

      blocks.push({ type: "code", code: codeLines.join("\n") });
      index++;
      continue;
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      index++;
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const items: string[] = [];

      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(lines[index].trim().slice(2));
        index++;
      }

      blocks.push({ type: "list", items });
      continue;
    }

    const paragraphLines = [trimmed];
    index++;

    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].trim().startsWith("#") &&
      !lines[index].trim().startsWith("- ") &&
      !lines[index].trim().startsWith("```")
    ) {
      paragraphLines.push(lines[index].trim());
      index++;
    }

    blocks.push({ type: "paragraph", text: paragraphLines.join(" ") });
  }

  return blocks;
}

function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="rounded bg-slate-950 px-1.5 py-0.5 text-emerald-200">
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
}

export function MarkdownView({ content }: MarkdownViewProps) {
  const blocks = parseMarkdown(content);

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          if (block.level === 1) {
            return (
              <h1 key={index} className="text-4xl font-bold text-white">
                {block.text}
              </h1>
            );
          }

          if (block.level === 2) {
            return (
              <h2 key={index} className="border-t border-white/10 pt-6 text-2xl font-semibold text-white">
                {block.text}
              </h2>
            );
          }

          return (
            <h3 key={index} className="text-xl font-semibold text-emerald-100">
              {block.text}
            </h3>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2 text-slate-300">
              {block.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-emeraldBrand" />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "code") {
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-lg border border-white/10 bg-slate-950 p-4 text-sm leading-6 text-slate-100"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        return (
          <p key={index} className="leading-8 text-slate-300">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
