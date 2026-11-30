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
};

export default function Principles({
  title,
  headingId = 'principles-title',
  lead,
  items,
  classes,
}: Props) {
  return (
    <section className={classes.section} aria-labelledby={headingId}>
      <div className={classes.inner}>
        <h2 className={classes.title} id={headingId}>
          {title}
        </h2>
        {lead && <p className={classes.lead}>{lead}</p>}
        <ol className={classes.grid}>
          {items.map((item, index) => (
            <li
              key={item.number}
              className={[classes.card, index === 0 && classes.active].filter(Boolean).join(' ')}
            >
              <span className={classes.number}>{item.number}</span>
              <div className={classes.body}>
                <h3 className={classes.cardTitle}>{item.title}</h3>
                <p className={classes.text}>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
