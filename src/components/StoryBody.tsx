import Image from "next/image";
import type { ReactNode } from "react";
import { isSafeUrl, videoEmbedUrl } from "@/lib/cms/core.mjs";
import { StoryVideo } from "./StoryMedia";

/**
 * Story body renderer. Editors write plain text with light formatting:
 * blank line = new paragraph, ## / ### headings, > quote, - list,
 * **bold**, *italic*, [text](https://…) link, ![alt](url) picture,
 * and a YouTube/Vimeo link alone on a line becomes an embedded video.
 * Everything is rendered as React elements — raw HTML is never injected.
 */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\)|!\[[^\]]*\]\([^)\s]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("![")) {
      const alt = token.slice(2, token.indexOf("]"));
      const url = token.slice(token.indexOf("(") + 1, -1);
      nodes.push(
        isSafeUrl(url) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} src={url} alt={alt} className="my-4 w-full rounded-2xl" loading="lazy" />
        ) : (
          alt
        ),
      );
    } else if (token.startsWith("[")) {
      const label = token.slice(1, token.indexOf("]"));
      const url = token.slice(token.indexOf("(") + 1, -1);
      nodes.push(
        isSafeUrl(url) ? (
          <a
            key={key}
            href={url}
            {...(/^https?:\/\//.test(url)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {label}
          </a>
        ) : (
          label
        ),
      );
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function StoryBody({ body, title }: { body: string; title: string }) {
  const blocks = body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <>
      {blocks.map((block, idx) => {
        const key = `block-${idx}`;
        const embed = videoEmbedUrl(block);
        if (embed && /^https?:\/\/\S+$/.test(block)) {
          return <StoryVideo key={key} embedUrl={block} title={title} />;
        }
        const picture = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
        if (picture && isSafeUrl(picture[2])) {
          return (
            <figure key={key} className="my-8">
              <div className="overflow-hidden rounded-2xl border border-border-base dark:border-white/10">
                <Image
                  src={picture[2]}
                  alt={picture[1] || title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="h-auto w-full object-cover"
                />
              </div>
              {picture[1] ? (
                <figcaption className="mt-3 text-center text-sm text-text-muted">
                  {picture[1]}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        if (block.startsWith("### ")) return <h3 key={key}>{renderInline(block.slice(4), key)}</h3>;
        if (block.startsWith("## ")) return <h2 key={key}>{renderInline(block.slice(3), key)}</h2>;
        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={key}
              className="my-8 border-l-4 border-gold-500 pl-5 font-display text-xl italic text-primary-950 dark:text-white"
            >
              {renderInline(block.replace(/^> ?/gm, ""), key)}
            </blockquote>
          );
        }
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={key}>
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.slice(2), `${key}-${i}`)}</li>
              ))}
            </ul>
          );
        }
        return <p key={key}>{renderInline(lines.join(" "), key)}</p>;
      })}
    </>
  );
}
