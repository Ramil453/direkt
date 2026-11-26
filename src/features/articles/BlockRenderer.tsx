import type { ArticleBlock } from './types';

// Рендерит блоки статьи. Стили добавим после просмотра макета статьи
export function BlockRenderer({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return <p key={i}>{block.text}</p>;
          case 'heading': {
            const Tag = `h${block.level}` as const;
            return <Tag key={i}>{block.text}</Tag>;
          }
          case 'image':
            return (
              <figure key={i}>
                {/* Заменим на next/image после уточнения источника картинок */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={block.src} alt={block.alt} />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
              <Tag key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </Tag>
            );
          }
          case 'quote':
            return (
              <blockquote key={i}>
                {block.text}
                {block.author && <cite>{block.author}</cite>}
              </blockquote>
            );
        }
      })}
    </>
  );
}
