import styles from './Principles.module.scss';

type Card = {
  number: string;
  title: string;
  description: string;
};

type Props = {
  title: string;
  headingId?: string;
  lead?: string;
  items: readonly Card[];
  classes: Record<string, string>;
  appearance: 'tilda' | 'bitrix' | 'laravel' | 'pwa' | 'apk';
};

export default function Principles({
  title,
  headingId = 'principles-title',
  lead,
  items,
  classes,
  appearance,
}: Props) {
  return (
    <section className={classes.section} aria-labelledby={headingId}>
      <div className={classes.inner}>
        <h2 className={classes.title} id={headingId}>
          {title}
        </h2>
        {lead && <p className={classes.lead}>{lead}</p>}
        <ol className={[styles.grid, styles[appearance], classes.grid].filter(Boolean).join(' ')}>
          {items.map((item, index) => (
            <li
              key={item.number}
              className={[styles.card, classes.card, index === 0 && classes.active]
                .filter(Boolean)
                .join(' ')}
            >
              <span className={[styles.number, classes.number].filter(Boolean).join(' ')}>
                {item.number}
              </span>
              <div className={classes.body}>
                <h3 className={[styles.cardTitle, classes.cardTitle].filter(Boolean).join(' ')}>
                  {item.title}
                </h3>
                <p className={[styles.text, classes.text].filter(Boolean).join(' ')}>
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
