type Stage = { title: string; mobileTitle?: string; description?: string };

type Props = {
  stages: readonly Stage[];
  classes: Record<string, string>;
  highlightFirst?: boolean;
  plain?: boolean;
  title?: string;
  mobileTitle?: string;
};

export default function Stages({
  stages,
  classes: c,
  highlightFirst = false,
  plain = false,
  title = 'Этапы разработки',
  mobileTitle,
}: Props) {
  return (
    <section className={c.section} aria-labelledby="stages-title">
      <div className={c.inner}>
        <h2 className={c.title} id="stages-title">
          {mobileTitle ? (
            <>
              <span className={c.desktopOnly}>{title}</span>
              <span className={c.mobileOnly}>{mobileTitle}</span>
            </>
          ) : title}
        </h2>
        <ol className={c.grid}>
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className={[c.card, highlightFirst && index === 0 && c.active]
                .filter(Boolean)
                .join(' ')}
            >
              {plain ? (
                stage.title
              ) : (
                <h3 className={c.cardTitle}>
                  {stage.mobileTitle ? (
                    <>
                      <span className={c.desktopOnly}>{stage.title}</span>
                      <span className={c.mobileOnly}>{stage.mobileTitle}</span>
                    </>
                  ) : (
                    stage.title
                  )}
                </h3>
              )}
              {stage.description && <p className={c.text}>{stage.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
