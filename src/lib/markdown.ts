/**
 * Small, dependency-free Markdown renderer.
 *
 * Deliberately limited to what the content in /content actually uses:
 * headings, paragraphs, lists, quotes, rules, fenced code, inline formatting,
 * links and images. Anything else is left as plain text rather than guessed at.
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(text: string): string {
  let out = text;

  // Inline code first, so its contents are never touched by later rules.
  const codes: string[] = [];
  out = out.replace(/`([^`\n]+)`/g, (_, code: string) => {
    const index = codes.push(`<code>${code}</code>`) - 1;
    return `\u0000IC${index}\u0000`;
  });

  out = out.replace(
    /!\[([^\]]*)\]\(([^)\s]+)\)/g,
    '<img src="$2" alt="$1" loading="lazy" />'
  );
  out = out.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    '<a href="$2" rel="noopener noreferrer">$1</a>'
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/(^|[^_])_([^_\n]+)_/g, "$1<em>$2</em>");

  return out.replace(/\u0000IC(\d+)\u0000/g, (_, i: string) => codes[Number(i)]);
}

export function renderMarkdown(markdown: string): string {
  const source = markdown.replace(/\r\n/g, "\n");

  const codeBlocks: string[] = [];
  const prepared = source.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang: string, code: string) => {
    const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
    const index =
      codeBlocks.push(`<pre><code${cls}>${escapeHtml(code.replace(/\n$/, ""))}</code></pre>`) - 1;
    return `\u0000CB${index}\u0000`;
  });

  const lines = prepared.split("\n");
  const blocks: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listOrdered = false;
  let quote: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(`<p>${inline(paragraph.join(" ").replace(/\s+/g, " ").trim())}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    const tag = listOrdered ? "ol" : "ul";
    blocks.push(`<${tag}>${list.map((item) => `<li>${inline(item)}</li>`).join("")}</${tag}>`);
    list = [];
  };
  const flushQuote = () => {
    if (!quote.length) return;
    blocks.push(`<blockquote><p>${inline(quote.join(" ").trim())}</p></blockquote>`);
    quote = [];
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    // Fenced code placeholder
    const codePlaceholder = line.match(/^\u0000CB(\d+)\u0000$/);
    if (codePlaceholder) {
      flushAll();
      blocks.push(codeBlocks[Number(codePlaceholder[1])]);
      continue;
    }

    if (!line.trim()) {
      flushAll();
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      flushAll();
      blocks.push("<hr />");
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      blocks.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      continue;
    }

    const quoteLine = line.match(/^>\s?(.*)$/);
    if (quoteLine) {
      flushParagraph();
      flushList();
      quote.push(quoteLine[1]);
      continue;
    }

    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) {
      flushParagraph();
      flushQuote();
      if (list.length && listOrdered) flushList();
      listOrdered = false;
      list.push(bullet[1]);
      continue;
    }

    const numbered = line.match(/^\s*\d+\.\s+(.*)$/);
    if (numbered) {
      flushParagraph();
      flushQuote();
      if (list.length && !listOrdered) flushList();
      listOrdered = true;
      list.push(numbered[1]);
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }

  flushAll();
  return blocks.join("\n");
}

export function readingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
