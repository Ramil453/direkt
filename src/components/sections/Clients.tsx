'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Clients.module.scss';

const clients = [
  { file: 'chatapp.svg', name: 'ChatApp', width: 265, height: 62 },
  { file: 'mts.svg', name: 'МТС', width: 76, height: 76 },
  { file: '1c.svg', name: '1C', width: 103, height: 50 },
  { file: 'sigma.svg', name: 'Sigma messaging', width: 219, height: 62 },
  { file: 'timeweb.svg', name: 'Timeweb', width: 267, height: 42 },
  { file: 'sape.svg', name: 'Sape', width: 282, height: 78 },
  { file: 'mailganer.svg', name: 'Mailganer', width: 251, height: 54 },
  { file: 'pyrus.svg', name: 'Pyrus', width: 264, height: 88 },
  { file: 'justai.svg', name: 'Just AI', width: 208, height: 59 },
  { file: 'bitrix24.svg', name: 'Битрикс24', width: 211, height: 38 },
  { file: 'mail.svg', name: 'Mail', width: 192, height: 63 },
  { file: 'mtslink.svg', name: 'МТС Линк', width: 213, height: 63 },
  { file: 'yandex.svg', name: 'Yandex', width: 231, height: 55 },
  { file: '1cbitrix.svg', name: '1С-Битрикс', width: 273, height: 54 },
  { file: 'vkontakte.svg', name: 'ВКонтакте', width: 221, height: 38 },
  { file: 'amocrm.svg', name: 'amoCRM', width: 279, height: 54 },
];

const moreClients = [
  { file: 'taif-nk.png', name: 'ТАИФ-НК АЗС', width: 1118, height: 66 },
  { file: 'ivf-rt.png', name: 'ИВФ РТ', width: 838, height: 191 },
  { file: 'kazan-digital-week.png', name: 'Kazan Digital Week', width: 567, height: 191 },
  { file: 'kazan-airport.png', name: 'Kazan International Airport', width: 433, height: 295 },
  { file: 'geomix.png', name: 'ГЕОМИКС', width: 740, height: 155 },
  { file: 'magnit-market.png', name: 'Магнит Маркет', width: 612, height: 215 },
  { file: 'ascr.png', name: 'АСЦР', width: 211, height: 309 },
  { file: 'rt-engineering.png', name: 'РТ Инжиниринг', width: 468, height: 191 },
  { file: 'sochi-airport.png', name: 'Международный аэропорт Сочи', width: 530, height: 240 },
  { file: 'rest.png', name: '.рест', width: 612, height: 166 },
  { file: 'fnl.png', name: 'ФНЛ', width: 690, height: 183 },
  { file: 'rubin.png', name: 'Рубин Казань', width: 213, height: 293 },
  { file: 'maravia.png', name: 'Maravia', width: 740, height: 146 },
  { file: 'cheeseria.png', name: 'Cheeseria', width: 413, height: 244 },
  { file: 'kamala-theatre.png', name: 'Театр Камала', width: 471, height: 264 },
  { file: 'krasnodar-airport.png', name: 'Международный аэропорт Краснодар', width: 710, height: 190 },
];

export default function Clients() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={styles.clients} aria-labelledby="clients-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="clients-title">
          Мы работаем <span>для них</span>
        </h2>
        <ul className={styles.grid}>
          {clients.map((client) => (
            <li className={styles.logoCell} key={client.file}>
              <Image
                src={`/images/clients/${client.file}`}
                alt={client.name}
                width={client.width}
                height={client.height}
                sizes="(max-width: 620px) 40vw, (max-width: 900px) 26vw, 18vw"
              />
            </li>
          ))}
        </ul>
        <div
          className={`${styles.more} ${expanded ? styles.moreOpen : ''}`}
          id="clients-more"
          inert={!expanded}
        >
          <ul className={`${styles.grid} ${styles.moreGrid}`}>
            {moreClients.map((client, index) => (
              <li
                className={styles.logoCell}
                key={client.file}
                style={{ transitionDelay: expanded ? `${index * 35}ms` : '0ms' }}
              >
                <Image
                  src={`/images/clients/more/${client.file}`}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  sizes="(max-width: 620px) 22vw, (max-width: 900px) 26vw, 18vw"
                />
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          className={`${styles.toggle} ${expanded ? styles.toggleOpen : ''}`}
          aria-expanded={expanded}
          aria-controls="clients-more"
          aria-label={expanded ? 'Свернуть список партнёров' : 'Показать больше партнёров'}
          onClick={() => setExpanded((value) => !value)}
        >
          <svg viewBox="0 0 40 28" width="40" height="28" fill="none" aria-hidden="true">
            <path d="M3 3l17 10L37 3M3 15l17 10 17-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}