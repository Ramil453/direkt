import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  classes: {
    more?: string;
    button?: string;
    open?: string;
    close?: string;
    list?: string;
  };
};

export default function ShowMore({ children, classes: c }: Props) {
  return (
    <details className={c.more}>
      <summary className={c.button}>
        <span className={c.open}>Смотреть еще</span>
        <span className={c.close}>Свернуть</span>
      </summary>
      <ul className={c.list}>{children}</ul>
    </details>
  );
}
