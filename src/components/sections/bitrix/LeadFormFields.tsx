'use client';

import { useState, type FormEvent } from 'react';
import styles from './LeadForm.module.scss';

type Props = { packageOptions: string[] };

export default function LeadFormFields({ packageOptions }: Props) {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Отправку заявок подключим вместе с бэкендом (как и в форме на главной)
    setFeedback('Отправка заявок пока не подключена. Данные не отправлялись.');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onChange={() => setFeedback('')}>
      <div className={styles.field}>
        <label htmlFor="bitrix-name">Имя</label>
        <input
          className={styles.control}
          id="bitrix-name"
          name="name"
          type="text"
          placeholder="Алексей"
          autoComplete="name"
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="bitrix-phone">Телефон</label>
        <input
          className={styles.control}
          id="bitrix-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder="+7 (___) ___-__-__"
          autoComplete="tel"
          required
        />
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="bitrix-email">Email</label>
        <input
          className={styles.control}
          id="bitrix-email"
          name="email"
          type="email"
          placeholder="alex@company.ru"
          autoComplete="email"
          required
        />
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="bitrix-package">Пакет</label>
        <select className={styles.control} id="bitrix-package" name="package" defaultValue="">
          <option value="">Выберите пакет (необязательно)</option>
          {packageOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="bitrix-message">О проекте</label>
        <textarea
          className={`${styles.control} ${styles.textarea}`}
          id="bitrix-message"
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
