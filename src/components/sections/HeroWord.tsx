'use client';

import { useEffect, useState } from 'react';
import styles from './Hero.module.scss';

const words = [
  'Цифровых',
  'Маркетинговых',
  'Уникальных',
  'Творческих',
  'Автоматизированных',
  'Технических',
  'Функциональных',
  'Надежных',
] as const;

export default function HeroWord() {
  const [display, setDisplay] = useState({ index: 0, length: words[0].length });

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let length: number = words[0].length;
    let deleting = true;

    function tick() {
      if (deleting) {
        length -= 1;
        setDisplay({ index, length });
        if (length === 0) {
          deleting = false;
          index = (index + 1) % words.length;
          timer = setTimeout(tick, 320);
        } else {
          timer = setTimeout(tick, 100);
        }
      } else {
        length += 1;
        setDisplay({ index, length });
        if (length === words[index].length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
        } else {
          timer = setTimeout(tick, 140);
        }
      }
    }

    function updateMotion() {
      clearTimeout(timer);
      index = 0;
      length = words[0].length;
      deleting = true;
      setDisplay({ index: 0, length: words[0].length });
      if (!preference.matches) timer = setTimeout(tick, 2200);
    }

    updateMotion();
    preference.addEventListener('change', updateMotion);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener('change', updateMotion);
    };
  }, []);

  return (
    <span className={styles.accent}>
      <span className={styles.srOnly}>Цифровых</span>
      <span className={styles.wordSpace} aria-hidden="true">
        {words.map((word) => <span className={styles.wordMeasure} key={word}>{word}</span>)}
        <span className={styles.wordVisible}>
          {Array.from(words[display.index], (letter, index) => (
            <span
              className={index < display.length ? styles.letterVisible : styles.letterHidden}
              key={index}
              style={{ backgroundPosition: `-${index * 0.7}em 0` }}
            >
              {letter}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
