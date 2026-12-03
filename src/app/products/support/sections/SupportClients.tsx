'use client';

import Image from 'next/image';
import { useState } from 'react';
import { clients } from '../content';
import styles from '../page.module.scss';

export default function SupportClients() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={`${styles.container} ${styles.clients}`} aria-labelledby="clients-title">
      <h2 id="clients-title">Мы работаем <span>с ними</span></h2>
      <ul className={`${styles.clientGrid} ${expanded ? styles.clientGridExpanded : ''}`} id="support-clients">
        {clients.map((client) => (
          <li key={client.name} className={styles.clientCell}>
            {'file' in client ? (
              <Image
                src={`/images/clients/${client.file}`}
                alt={client.name}
                width={client.width}
                height={client.height}
              />
            ) : (
              <span>{client.name}</span>
            )}
          </li>
        ))}
      </ul>
      <button
        className={styles.showClients}
        type="button"
        aria-expanded={expanded}
        aria-controls="support-clients"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? 'Свернуть' : 'Смотреть еще'}
      </button>
    </section>
  );
}
