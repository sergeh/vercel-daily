import Image from "next/image";
import type { ContentBlock } from "@/lib/types";

export function ArticleContent({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, index) => <Block key={index} block={block} />);
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="whitespace-pre-line">
          <InlineText text={block.text} />
        </p>
      );
    case "heading": {
      const Heading = block.level === 2 ? "h2" : "h3";
      return (
        <Heading
          className={`pt-4 font-semibold ${block.level === 2 ? "text-3xl" : "text-2xl"}`}
        >
          <InlineText text={block.text} />
        </Heading>
      );
    }
    case "blockquote":
      return (
        <blockquote className="border-l-4 border-neutral-300 pl-5 italic">
          <InlineText text={block.text} />
        </blockquote>
      );
    case "unordered-list":
    case "ordered-list": {
      const ordered = block.type === "ordered-list";
      const List = ordered ? "ol" : "ul";
      return (
        <List
          className={`space-y-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}
        >
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "image":
      // The API currently sends images without a source.
      if (!block.src) return null;
      return (
        <figure>
          <Image
            src={block.src}
            alt={block.alt}
            width={1600}
            height={900}
            sizes="(min-width: 768px) 728px, 100vw"
            className="rounded-lg"
          />
          {block.caption && (
            <figcaption className="mt-2 text-sm text-neutral-600">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
}

// The API's text contains Markdown links, bold, code and italics.
const MARKDOWN = /\[(.+?)\]\((https?:.+?)\)|\*\*([^]+?)\*\*|`(.+?)`|\*(.+?)\*/;

function InlineText({ text }: { text: string }): React.ReactNode {
  const match = MARKDOWN.exec(text);
  if (!match) return text;

  const [whole, label, href, bold, code, italic] = match;
  return (
    <>
      {text.slice(0, match.index)}
      {label && (
        <a href={href} className="underline underline-offset-4">
          <InlineText text={label} />
        </a>
      )}
      {bold && (
        <strong>
          <InlineText text={bold} />
        </strong>
      )}
      {code && <code className="font-mono text-base">{code}</code>}
      {italic && <em>{italic}</em>}
      <InlineText text={text.slice(match.index + whole.length)} />
    </>
  );
}
