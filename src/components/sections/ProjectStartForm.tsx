'use client';

import { useState, type FormEvent } from 'react';
import styles from './ProjectStart.module.scss';

export default function ProjectStartForm() {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('Отправка заявок пока не подключена. Данные не отправлялись.');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.visuallyHidden} htmlFor="project-name">
        Имя
      </label>
      <input
        className={styles.input}
        id="project-name"
        name="name"
        type="text"
        placeholder="Имя"
        autoComplete="name"
        required
        onChange={() => setFeedback('')}
      />

      <label className={styles.visuallyHidden} htmlFor="project-phone">
        Телефон
      </label>
      <input
        className={styles.input}
        id="project-phone"
        name="phone"
        type="tel"
        placeholder="Телефон"
        autoComplete="tel"
        required
        onChange={() => setFeedback('')}
      />

      <label className={styles.visuallyHidden} htmlFor="project-email">
        Электронная почта
      </label>
      <input
        className={styles.input}
        id="project-email"
        name="email"
        type="email"
        placeholder="Электронная почта"
        autoComplete="email"
        required
        onChange={() => setFeedback('')}
      />

      <label className={styles.consent}>
        <input name="personalDataConsent" type="checkbox" required />
        <span>Согласие на обработку персональных данных*</span>
      </label>

      <button className={styles.submit} type="submit">
        Поехали!
      </button>

      {feedback && (
        <p className={styles.feedback} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}