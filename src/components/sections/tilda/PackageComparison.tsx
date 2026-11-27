import {
  comparisonPackages,
  comparisonRows,
  comparisonTerms,
} from '@/features/tilda/content';
import type { Mark } from '@/features/tilda/types';
import styles from './PackageComparison.module.scss';

function MarkCell({ mark }: { mark: Mark }) {
  if (mark === 'yes') {
    return (
      <td>
        <span aria-label="Входит в пакет">✓</span>
      </td>
    );
  }
  if (mark === 'option') {
    return <td>опция</td>;
  }
  return (
    <td>
      <span aria-label="Не входит в пакет">—</span>
    </td>
  );
}

export default function PackageComparison() {
  return (
    <section className={styles.section} id="compare" aria-labelledby="compare-title">
      <div className={styles.inner}>
        <details className={styles.panel} open>
          <summary className={styles.summary}>
            <h2 className={styles.title} id="compare-title">
              Сравнить пакеты
            </h2>
            <span className={styles.chevron} aria-hidden="true" />
          </summary>

          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Возможности</th>
                  {comparisonPackages.map((name) => (
                    <th scope="col" key={name}>
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((mark, index) => (
                      <MarkCell key={comparisonPackages[index]} mark={mark} />
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Срок</th>
                  {comparisonTerms.map((term) => (
                    <td key={term}>{term}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
