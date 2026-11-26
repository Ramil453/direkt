import Image from 'next/image';
import type { Article, ArticleBlock } from '@/features/articles/types';
import styles from './Blog.module.scss';

const topics = ['#кейсы', '#интересы', '#будущее', '#бизнес', '#технологии', '#гайды'];
const archiveTopics = ['про КЕЙСЫ', 'про ИНТЕРЕСЫ', 'про БУДУЩЕЕ', 'про БИЗНЕС', 'про ТЕХНОЛОГИИ', 'ГАЙДЫ'];

type ArticleImageBlock = Extract<ArticleBlock, { type: 'image' }>;

function getCoverImage(blocks: ArticleBlock[]): ArticleImageBlock | undefined {
  return blocks.find(
    (block): block is ArticleImageBlock => block.type === 'image' && Boolean(block.src.trim()),
  );
}

function ArticleCard({ article, featured }: { article: Article; featured: boolean }) {
  const cover = getCoverImage(article.blocks);
  const cardClassName = [styles.card, featured ? styles.featured : '', cover ? styles.withCover : '']
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClassName}>
      {cover && (
        <Image
          className={styles.cover}
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 66vw"
          unoptimized
        />
      )}
      <time className={styles.date}>{article.publishedAt}</time>
      <h3 className={styles.articleTitle}>{article.title}</h3>
    </article>
  );
}

function ArchiveTopics() {
  return (
    <aside className={styles.archive} aria-label="Темы статей">
      <h3 className={styles.archiveTitle}>Все статьи</h3>
      <ul className={styles.archiveTopics}>
        {archiveTopics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </aside>
  );
}

export default function Blog({ articles }: { articles: Article[] }) {
  return (
    <section className={styles.blog} id="blog" aria-labelledby="blog-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading} id="blog-title">
            Блог
          </h2>
          <p className={styles.topics}>
            {topics.map((topic) => (
              <span key={topic}>{topic}</span>
            ))}
          </p>
        </header>

        {articles.length > 0 ? (
          <div className={styles.grid}>
            {articles.map((article, index) => (
              <ArticleCard key={article.id} article={article} featured={index === 0} />
            ))}
            <ArchiveTopics />
          </div>
        ) : (
          <p className={styles.emptyState}>Пока нет статей.</p>
        )}
      </div>
    </section>
  );
}