import Image from 'next/image';
import ShowMore from './ShowMore';

type Review = {
  initials: string;
  name: string;
  role: string;
  tag: string;
  text: string;
  featured?: boolean;
  mobileMore?: boolean;
  logo?: { src: string; width: number; height: number; alt: string };
};

type Props = {
  reviews: readonly Review[];
  classes: Record<string, string>;
  semanticAuthor?: boolean;
};

function ReviewCard({
  review,
  classes: c,
  extra = false,
  semanticAuthor = false,
}: {
  review: Review;
  classes: Record<string, string>;
  extra?: boolean;
  semanticAuthor?: boolean;
}) {
  return (
    <li
      className={[c.card, review.featured && c.featured, extra && c.desktopOnly]
        .filter(Boolean)
        .join(' ')}
    >
      <figure className={c.figure}>
        <span className={c.tag}>{review.tag}</span>
        <span className={c.quote} aria-hidden="true">
          ”
        </span>
        <blockquote className={c.text}>{review.text}</blockquote>
        <figcaption className={c.author}>
          <span className={c.avatar} aria-hidden={semanticAuthor ? undefined : true}>
            {review.initials}
          </span>
          <span>
            {semanticAuthor ? (
              <>
                <strong>{review.name}</strong>
                <small>{review.role}</small>
              </>
            ) : (
              <>
                <span className={c.name}>{review.name}</span>
                <span className={c.role}>{review.role}</span>
              </>
            )}
          </span>
          {review.logo && (
            <Image
              className={c.logo}
              src={review.logo.src}
              alt={review.logo.alt}
              width={review.logo.width}
              height={review.logo.height}
            />
          )}
        </figcaption>
      </figure>
    </li>
  );
}

export default function Reviews({ reviews, classes: c, semanticAuthor = false }: Props) {
  const extra = reviews.filter((review) => review.mobileMore);
  return (
    <section className={c.section} aria-labelledby="reviews-title">
      <div className={c.inner}>
        <h2 className={c.title} id="reviews-title">
          Отзывы
        </h2>
        <ul className={c.grid}>
          {reviews.map((review) => (
            <ReviewCard
              key={review.name}
              review={review}
              classes={c}
              extra={review.mobileMore}
              semanticAuthor={semanticAuthor}
            />
          ))}
        </ul>
        {extra.length > 0 && (
          <ShowMore
            classes={{
              more: c.more,
              button: c.moreButton,
              open: c.moreOpen,
              close: c.moreClose,
              list: c.moreList,
            }}
          >
            {extra.map((review) => (
              <ReviewCard
                key={review.name}
                review={review}
                classes={c}
                semanticAuthor={semanticAuthor}
              />
            ))}
          </ShowMore>
        )}
      </div>
    </section>
  );
}
