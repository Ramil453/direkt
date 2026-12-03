'use client';

import { useSyncExternalStore } from 'react';
import styles from '../page.module.scss';

const deadline = Date.parse('2027-01-01T00:00:00+03:00') / 1000;

function subscribe(callback: () => void) {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
}

function getSnapshot() {
  return Math.floor(Date.now() / 1000);
}

function getServerSnapshot() {
  return null;
}

export default function Promotion() {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const remaining = now === null ? null : Math.max(0, deadline - now);
  const expired = remaining === 0;
  const parts = remaining === null ? null : [
    Math.floor(remaining / 86400),
    Math.floor((remaining % 86400) / 3600),
    Math.floor((remaining % 3600) / 60),
    remaining % 60,
  ];

  return (
    <section className={styles.promotion} id="promotion" aria-labelledby="promotion-title">
      <p className={styles.label}>Акция на внедрение КЭДО Битрикс24</p>
      {expired ? (
        <h2 id="promotion-title">Срок акции истёк</h2>
      ) : (
        <>
          <h2 id="promotion-title">Скидка 10% на тарифы с КЭДО + Госключ</h2>
          <p>
            Перейдите на тариф Профессиональный или Энтерпрайз с выгодой в 10% на целый год.
            Вы получите не только удобный кадровый документооборот, но и максимальные возможности
            Битрикс24 для развития всей компании!
          </p>
          <ul className={styles.promotionBenefits}>
            <li>Скидка для тех, кто внедряет КЭДО впервые</li>
            <li>Скидка для внедрения дополнительного функционала</li>
          </ul>
          <div className={styles.countdown} aria-label="Время до окончания акции">
            {['дней', 'часов', 'минут', 'секунд'].map((label, index) => (
              <div key={label}>
                <strong>{parts === null ? '—' : String(parts[index]).padStart(2, '0')}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </>
      )}
      <a className={styles.button} href="#contacts">Оставить заявку</a>
    </section>
  );
}
