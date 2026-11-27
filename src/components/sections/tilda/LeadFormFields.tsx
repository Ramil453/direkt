'use client';

import { useState, type FormEvent } from 'react';
import { packs } from '@/features/tilda/content';
import styles from './LeadForm.module.scss';

export default function LeadFormFields() {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Отправку заявок подключим вместе с бэкендом (как и в форме на главной)
    setFeedback('Отправка заявок пока не подключена. Данные не отправлялись.');
  }

  const clearFeedback = () => setFeedback('');

  return (
    <form className={styles.form} onSubmit={handleSubmit} onChange={clearFeedback}>
      <div className={styles.field}>
        <label htmlFor="lead-name">Имя</label>
        <input
          className={styles.control}
          id="lead-name"
          name="name"
          type="text"
          placeholder="Алексей"
          autoComplete="name"
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="lead-phone">Телефон</label>
        <input
          className={styles.control}
          id="lead-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder="+7 (___) ___-__-__"
          autoComplete="tel"
          required
        />
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="lead-email">Email</label>
        <input
          className={styles.control}
          id="lead-email"
          name="email"
          type="email"
          placeholder="alex@company.ru"
          autoComplete="email"
          required
        />
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="lead-package">Пакет</label>
        <select className={styles.control} id="lead-package" name="package" defaultValue="">
          <option value="">Выберите пакет (необязательно)</option>
          {packs.map((pack) => (
            <option key={pack.id} value={pack.title}>
              {pack.title}
            </option>
          ))}
        </select>
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="lead-message">О проекте</label>
        <textarea
          className={`${styles.control} ${styles.textarea}`}
          id="lead-message"
          name="message"
          rows={3}
          placeholder="Расскажите пару слов о компании и задаче..."
        />
      </div>

      <label className={`${styles.consent} ${styles.wide}`}>
        <input name="personalDataConsent" type="checkbox" required />
        <span>
          Согласен с <span className={styles.link}>политикой конфиденциальности</span> и
          обработкой персональных данных
        </span>
      </label>

      <button className={`${styles.submit} ${styles.wide}`} type="submit">
        Поехали!
      </button>

      {feedback && (
        <p className={`${styles.feedback} ${styles.wide}`} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
