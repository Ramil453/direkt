'use client';

import { useId, useState, type FormEvent } from 'react';
import c from './LeadFormFields.module.scss';

type Props = {
  packageOptions?: readonly string[];
  variant: 'tilda' | 'bitrix' | 'laravel' | 'home';
  compact?: boolean;
  includeEmail?: boolean;
  highlightPrivacy?: boolean;
  verificationPlaceholder?: string;
};

export default function LeadFormFields({
  packageOptions = [],
  variant,
  compact = false,
  includeEmail = true,
  highlightPrivacy = false,
  verificationPlaceholder,
}: Props) {
  const [feedback, setFeedback] = useState('');
  const id = useId();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('Отправка заявок пока не подключена. Данные не отправлялись.');
  }

  return (
    <form
      className={`${c.form} ${c[variant] ?? ''}`}
      onSubmit={submit}
      onChange={() => setFeedback('')}
    >
      <div className={c.field}>
        <label className={c.label} htmlFor={`${id}-name`}>
          Имя
        </label>
        <input
          className={c.control}
          id={`${id}-name`}
          name="name"
          type="text"
          placeholder={compact ? 'Имя' : 'Алексей'}
          autoComplete="name"
          required
        />
      </div>
      <div className={c.field}>
        <label className={c.label} htmlFor={`${id}-phone`}>
          Телефон
        </label>
        <input
          className={c.control}
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder={compact ? 'Телефон' : '+7 (___) ___-__-__'}
          autoComplete="tel"
          required
        />
      </div>
      {includeEmail && (
        <div className={`${c.field ?? ''} ${c.wide ?? ''}`}>
          <label className={c.label} htmlFor={`${id}-email`}>
            {compact ? 'Электронная почта' : 'Email'}
          </label>
          <input
            className={c.control}
            id={`${id}-email`}
            name="email"
            type="email"
            placeholder={compact ? 'Электронная почта' : 'alex@company.ru'}
            autoComplete="email"
            required
          />
        </div>
      )}
      {compact && verificationPlaceholder && (
        <div className={`${c.control} ${c.verificationPlaceholder}`} aria-hidden="true">
          {verificationPlaceholder}
        </div>
      )}
      {!compact && (
        <>
          <div className={`${c.field} ${c.wide}`}>
            <label htmlFor={`${id}-package`}>Пакет</label>
            <select className={c.control} id={`${id}-package`} name="package" defaultValue="">
              <option value="">Выберите пакет (необязательно)</option>
              {packageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className={`${c.field} ${c.wide}`}>
            <label htmlFor={`${id}-message`}>О проекте</label>
            <textarea
              className={`${c.control ?? ''} ${c.textarea ?? ''}`}
              id={`${id}-message`}
              name="message"
              rows={3}
              placeholder="Расскажите пару слов о компании и задаче..."
            />
          </div>
        </>
      )}
      <label className={`${c.consent} ${c.wide ?? ''}`}>
        <input type="checkbox" name="personalDataConsent" required />
        <span>
          {compact ? (
            'Согласие на обработку персональных данных*'
          ) : (
            <>
              Согласен с{' '}
              {highlightPrivacy ? (
                <span className={c.link}>политикой конфиденциальности</span>
              ) : (
                'политикой конфиденциальности'
              )}{' '}
              и обработкой персональных данных
            </>
          )}
        </span>
      </label>
      <button className={`${c.submit} ${c.wide ?? ''}`} type="submit">
        Поехали!
      </button>
      {feedback && (
        <p className={`${c.feedback} ${c.wide ?? ''}`} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
