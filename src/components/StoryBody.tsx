import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlForImage } from "../../sanity/lib/image";
import { StoryVideo } from "./StoryMedia";

/** Portable Text renderer for CMS story bodies: text, pictures, videos. */
const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-8">
          <div className="overflow-hidden rounded-2xl border border-border-base dark:border-white/10">
            <Image
              src={urlForImage(value).width(1200).url()}
              alt={value.alt || ""}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full object-cover"
            />
          </div>
          {value.caption ? (
            <figcaption className="mt-3 text-center text-sm text-text-muted">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
    videoEmbed: ({ value }) => (
      <StoryVideo embedUrl={value?.url} caption={value?.caption} title={value?.caption || "Story video"} />
    ),
    videoFile: ({ value }) => (
      <StoryVideo fileUrl={value?.url} caption={value?.caption} title={value?.caption || "Story video"} />
    ),
  },
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-gold-500 pl-5 font-display text-xl italic text-primary-950 dark:text-white">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
};

export function StoryBody({ value }: { value: unknown[] }) {
  return <PortableText value={value as never} components={components} />;
}
