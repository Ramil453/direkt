'use client';

import { useId, useState, type FormEvent } from 'react';
import c from './LeadFormFields.module.scss';

type Props = {
  packageOptions?: readonly string[];
  variant: 'tilda' | 'tildaService' | 'bitrix' | 'laravel' | 'home';
  compact?: boolean;
  includeEmail?: boolean;
  highlightPrivacy?: boolean;
  verificationPlaceholder?: string;
  standardAppearance?: boolean;
};

export default function LeadFormFields({
  packageOptions = [],
  variant,
  compact = false,
  includeEmail = true,
  highlightPrivacy = false,
  verificationPlaceholder,
  standardAppearance = false,
}: Props) {
  const [feedback, setFeedback] = useState('');
  const id = useId();
  const classes = c;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('Отправка заявок пока не настроена. Данные не отправлялись.');
  }

  return (
    <form
      className={[c.form, c[variant], standardAppearance && c.standardFull].filter(Boolean).join(' ')}
      onSubmit={submit}
      onChange={() => setFeedback('')}
    >
      <div className={classes.field}>
        <label className={classes.label} htmlFor={`${id}-name`}>
          Имя
        </label>
        <input
          className={classes.control}
          id={`${id}-name`}
          name="name"
          type="text"
          placeholder={compact ? 'Имя' : 'Алексей'}
          autoComplete="name"
          minLength={2}
          required
        />
      </div>
      <div className={classes.field}>
        <label className={classes.label} htmlFor={`${id}-phone`}>
          Телефон
        </label>
        <input
          className={classes.control}
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder={compact ? 'Телефон' : '+7 (___) ___-__-__'}
          autoComplete="tel"
          onInput={(event) => {
            const digitCount = event.currentTarget.value.replace(/\D/g, '').length;
            event.currentTarget.setCustomValidity(
              digitCount >= 10 && digitCount <= 15
                ? ''
                : 'Введите телефон, содержащий от 10 до 15 цифр.',
            );
          }}
          required
        />
      </div>
      {includeEmail && (
        <div className={`${classes.field ?? ''} ${classes.wide ?? ''}`}>
          <label className={classes.label} htmlFor={`${id}-email`}>
            {compact ? 'Электронная почта' : 'Email'}
          </label>
          <input
            className={classes.control}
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
        <div
          className={`${classes.control} ${classes.verificationPlaceholder}`}
          aria-hidden="true"
        >
          {verificationPlaceholder}
        </div>
      )}
      {!compact && (
        <>
          <div className={`${classes.field} ${classes.wide}`}>
            <label htmlFor={`${id}-package`}>Пакет</label>
            <select
              className={classes.control}
              id={`${id}-package`}
              name="package"
              defaultValue=""
            >
              <option value="">Выберите пакет (необязательно)</option>
              {packageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className={`${classes.field} ${classes.wide}`}>
            <label htmlFor={`${id}-message`}>О проекте</label>
            <textarea
              className={`${classes.control ?? ''} ${classes.textarea ?? ''}`}
              id={`${id}-message`}
              name="message"
              rows={3}
              placeholder="Расскажите пару слов о компании и задаче..."
            />
          </div>
        </>
      )}
      <label className={`${classes.consent} ${classes.wide ?? ''}`}>
        <input type="checkbox" name="personalDataConsent" required />
        <span>
          {compact ? (
            'Согласие на обработку персональных данных*'
          ) : (
            <>
              Согласен с{' '}
              {highlightPrivacy ? (
                <span className={classes.link}>политикой конфиденциальности</span>
              ) : (
                'политикой конфиденциальности'
              )}{' '}
              и обработкой персональных данных
            </>
          )}
        </span>
      </label>
      <button className={`${classes.submit} ${classes.wide ?? ''}`} type="submit">
        Поехали!
      </button>
      {feedback && (
        <p
          className={`${classes.feedback} ${classes.wide ?? ''}`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
