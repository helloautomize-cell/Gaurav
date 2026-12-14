import Link from "next/link";
import type { ReactNode } from "react";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function markdownH2s(markdown: string) {
  return markdown
    .split(/\r?\n/)
    .filter((line) => line.startsWith("## ") && !line.startsWith("### "))
    .map((line) => {
      const text = line.slice(3).trim();
      return { id: slugify(text), text };
    });
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  return text.split(pattern).filter(Boolean).map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return isExternal(href) ? (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      ) : (
        <Link key={key} href={href}>{label}</Link>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={key}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function tableCells(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSpecial(line: string) {
  return /^#{2,3} /.test(line) || /^> ?/.test(line) || /^\|/.test(line) || /^- /.test(line) || /^\d+\. /.test(line);
}

/** Small, purpose-built renderer for the approved patient-guide markdown. */
export default function GuideMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let paragraphNumber = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      blocks.push(<h3 key={`h3-${i}`} id={slugify(text)}>{inline(text, `h3-${i}`)}</h3>);
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push(<h2 key={`h2-${i}`} id={slugify(text)}>{inline(text, `h2-${i}`)}</h2>);
      i += 1;
      continue;
    }

    if (/^> ?/.test(line)) {
      const quoted: string[] = [];
      while (i < lines.length && /^> ?/.test(lines[i])) {
        quoted.push(lines[i].replace(/^> ?/, ""));
        i += 1;
      }
      const isList = quoted.every((item) => item.startsWith("- "));
      blocks.push(
        isList ? (
          <ul key={`quote-${i}`} className="key-points">
            {quoted.map((item, itemIndex) => <li key={itemIndex}>{inline(item.slice(2), `quote-${i}-${itemIndex}`)}</li>)}
          </ul>
        ) : (
          <blockquote key={`quote-${i}`}>{quoted.map((item, itemIndex) => <p key={itemIndex}>{inline(item, `quote-${i}-${itemIndex}`)}</p>)}</blockquote>
        ),
      );
      continue;
    }

    if (/^\|/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        if (!/^\|[\s:-]+\|/.test(lines[i])) rows.push(tableCells(lines[i]));
        i += 1;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={`table-${i}`} className="table-scroll" role="region" aria-label="Scrollable table" tabIndex={0}>
          <table>
            <thead><tr>{head?.map((cell, cellIndex) => <th key={cellIndex}>{inline(cell, `th-${i}-${cellIndex}`)}</th>)}</tr></thead>
            <tbody>{body.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell, `td-${i}-${rowIndex}-${cellIndex}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(<ul key={`ul-${i}`}>{items.map((item, itemIndex) => <li key={itemIndex}>{inline(item, `ul-${i}-${itemIndex}`)}</li>)}</ul>);
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ""));
        i += 1;
      }
      blocks.push(<ol key={`ol-${i}`}>{items.map((item, itemIndex) => <li key={itemIndex}>{inline(item, `ol-${i}-${itemIndex}`)}</li>)}</ol>);
      continue;
    }

    const parts: string[] = [];
    const start = i;
    while (i < lines.length && lines[i].trim() && !isSpecial(lines[i])) {
      parts.push(lines[i]);
      i += 1;
    }
    const text = parts.join(" ");
    paragraphNumber += 1;
    blocks.push(<p key={`p-${start}`} className={paragraphNumber === 1 ? "answer-lead" : undefined}>{inline(text, `p-${start}`)}</p>);
  }

  return <>{blocks}</>;
}
