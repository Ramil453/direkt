'use client';

import { useState } from 'react';
import { security, technologies } from './content';
import styles from './page.module.scss';

export default function Technologies() {
  const [selected, setSelected] = useState<string | null>('branches');
  const [branchesDetails, setBranchesDetails] = useState(false);

  return (
    <section className={`${styles.content} ${styles.technologies}`} id="technologies" aria-labelledby="technologies-title">
      <p className={styles.label}>Возможности</p>
      <h2 className={styles.sectionTitle} id="technologies-title">Технологии тарифа Энтерпрайз</h2>
      <div className={styles.technologyList}>
        {technologies.map((item, index) => (
          <article className={`${styles.technology} ${index % 2 ? styles.technologyDark : ''} ${selected === item.id ? styles.open : ''}`} key={item.id}>
            <h3 className={styles.mobileHeading}>
              <button type="button" aria-expanded={selected === item.id} aria-controls={`${item.id}-content`} onClick={() => setSelected(selected === item.id ? null : item.id)}>{item.title}</button>
            </h3>
            <div className={styles.technologyBody} id={`${item.id}-content`}>
              {item.status && <span className={styles.status}>{item.status}</span>}
              <h3 className={styles.desktopHeading}>{item.title}</h3>
              {item.subtitle && <strong className={styles.subtitle}>{item.subtitle}</strong>}
              <p>{item.description}</p>
              {item.items && <ul className={`${styles.technologyItems} ${item.id === 'branches' && !branchesDetails ? styles.branchesCollapsed : ''}`} id={`${item.id}-items`}>{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>}
              {item.id === 'branches' && <button className={styles.detailsButton} type="button" aria-expanded={branchesDetails} aria-controls="branches-items" onClick={() => setBranchesDetails(!branchesDetails)}>{branchesDetails ? 'Свернуть' : 'Подробнее'}</button>}
              {item.note && <small>{item.note}</small>}
              {item.action && <a className={styles.outlineButton} href="#contacts">{item.action}</a>}
            </div>
          </article>
        ))}
        <article className={`${styles.technology} ${styles.security} ${selected === 'security' ? styles.open : ''}`}>
          <h3 className={styles.mobileHeading}><button type="button" aria-expanded={selected === 'security'} aria-controls="security-content" onClick={() => setSelected(selected === 'security' ? null : 'security')}>Усиленная безопасность</button></h3>
          <div className={styles.technologyBody} id="security-content">
            <h3 className={styles.desktopHeading}>Усиленная безопасность</h3>
            <ul className={styles.securityGrid}>{security.map((item) => <li key={item.title}>{'status' in item && <span className={styles.status}>{item.status}</span>}<h4>{item.title}</h4><p>{item.description}</p></li>)}</ul>
          </div>
        </article>
      </div>
      <aside className={styles.banner}>
        <div><h3>Получите все преимущества облачного тарифа Энтерпрайз</h3><p>Автоматизируйте бизнес уже сегодня!<br />Оставьте заявку, и мы свяжемся с вами, чтобы обсудить все детали!</p></div>
        <a className={styles.button} href="#contacts">Оставить заявку</a>
      </aside>
    </section>
  );
}
