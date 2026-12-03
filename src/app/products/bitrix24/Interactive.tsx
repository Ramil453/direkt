'use client';

import { useState } from 'react';
import { capabilities, cloudPlans, stages } from './content';
import styles from './page.module.scss';

type Selection = {
  title: string;
  description?: string;
  features?: readonly string[];
  result?: string;
};

export function SelectionSection({
  title,
  intro,
  items,
  id,
}: {
  title: string;
  intro?: string;
  items: readonly Selection[];
  id: string;
}) {
  const [selected, setSelected] = useState(0);
  const item = items[selected];

  return (
    <section className={`${styles.container} ${styles.selection} ${styles.mobileSelection}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 className={styles.sectionTitle} id={`${id}-title`}>{title}</h2>
      {intro && <p className={styles.selectionIntro}>{intro}</p>}
      <div className={styles.selectionButtons} aria-label={title}>
        {items.map((entry, index) => (
          <button
            type="button"
            className={styles.selectionButton}
            aria-pressed={selected === index}
            aria-controls={`${id}-detail`}
            key={entry.title}
            onClick={() => setSelected(index)}
          >
            <span className={styles.circle}>{String(index + 1).padStart(2, '0')}</span>
            <span>{entry.title}</span>
          </button>
        ))}
      </div>
      <div className={styles.selectionDetail} id={`${id}-detail`} aria-live="polite">
        <h3>{item.title}</h3>
        <p>{item.description ?? 'Подробности можно уточнить у наших специалистов.'}</p>
        {item.features && <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
        {item.result && <p className={styles.result}><span>Результат:</span> {item.result}</p>}
        <a className={styles.button} href="#contacts">Заказать внедрение</a>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <SelectionSection
      id="capabilities"
      title="Что такое Битрикс24?"
      intro="Вам не нужно искать десятки сервисов для различных процессов и интегрировать их друг с другом — всё, что вы ищете, уже есть в Битрикс24, готовое для работы на старте, по низкой цене."
      items={capabilities}
    />
  );
}

export function Stages() {
  return <SelectionSection id="stages" title="Этапы внедрения Битрикс24" items={stages} />;
}

export function CloudPricing() {
  const [period, setPeriod] = useState<'month' | 'year'>('year');

  return (
    <section className={`${styles.container} ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <h2 className={styles.sectionTitle} id="pricing-title">Актуальные тарифы Битрикс24</h2>
      <p className={styles.pricingDisclaimer}>Цены и условия приведены по макету; актуальность уточняйте у специалистов.</p>
      <div className={styles.pricingIntro}>
        <p>Битрикс24 — это бизнес-инструмент, который помогает эффективно управлять компанией, планировать работу, делегировать задачи и контролировать их</p>
        <strong>Цены указаны за всю компанию,<br />а не за отдельных пользователей</strong>
        <p>Цена по АКЦИИ</p>
        <p>Цены для тех, кто уже покупал тариф ранее, <a href="#contacts">СМОТРИТЕ ЗДЕСЬ</a></p>
        <small>Скидка 40% в августе доступна при оформлении единого заказа на лицензию и подписку на год. Актуальность условий уточняйте у специалистов.</small>
      </div>
      <div className={styles.period} aria-label="Период оплаты">
        <button type="button" aria-pressed={period === 'month'} onClick={() => setPeriod('month')}>на месяц</button>
        <button type="button" aria-pressed={period === 'year'} onClick={() => setPeriod('year')}>на год</button>
      </div>
      {period === 'month' && (
        <p className={styles.periodNote} role="status">Стоимость при оплате за месяц уточняйте у наших специалистов.</p>
      )}
      <div className={styles.cloudGrid}>
        {cloudPlans.map((plan) => (
          <article className={`${styles.plan} ${styles.cloudPlan} ${plan.name === 'Стандартный' ? styles.featuredPlan : ''}`} key={plan.name}>
            <h3>{plan.name}</h3>
            {plan.description && <p className={styles.planDescription}>{plan.description}</p>}
            {plan.name === 'Энтерпрайз' && <a className={styles.enterpriseLink} href="#contacts">ПОЧЕМУ БИТРИКС24 ЭНТЕРПРАЙЗ?</a>}
            <div className={styles.planPricing}>
              <p className={styles.users}>{plan.users ?? 'неограниченно пользователей'}</p>
              {!plan.price ? (
                <p className={styles.free}>Бесплатно</p>
              ) : period === 'year' ? (
                <>
                  <p className={styles.oldPrice}><s>{plan.oldPrice} ₽/мес.</s></p>
                  <p className={styles.price}>{plan.price} ₽/мес.<span className={styles.discount}>-20%</span></p>
                  <p className={styles.priceNote}>за всех пользователей</p>
                </>
              ) : <p className={styles.monthPrice}>Уточнить стоимость</p>}
            </div>
            <ul className={styles.planFeatures}>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className={`${styles.button} ${styles.planAction}`} href="#contacts">{plan.price ? 'Купить' : 'Создать'}</a>
          </article>
        ))}
      </div>
      <div className={styles.pricingActions}>
        <a href="#contacts">УСЛОВИЯ АКЦИИ</a>
        <a className={styles.button} href="#contacts">СРАВНИТЬ ТАРИФЫ</a>
      </div>
    </section>
  );
}
