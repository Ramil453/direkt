'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import styles from './SiteMenu.module.scss';

const navigation = [
  { label: 'Направления', href: '/#directions' },
  { label: 'Работы', href: '/#works' },
  { label: 'Продукты', href: '/products' },
  { label: 'Блог', href: '/#blog' },
  { label: 'О нас', href: '/about' },
  { label: 'Контакты', href: '/contact' },
] as const;

type Phase = 'closed' | 'opening' | 'open' | 'closing';

function MenuButton({
  open,
  controls,
  onClick,
  buttonRef,
}: {
  open: boolean;
  controls: string;
  onClick: () => void;
  buttonRef?: React.Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
      type="button"
      aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

function lockScroll() {
  const root = document.documentElement;
  const body = document.body;
  const scrollY = window.scrollY;
  const previous = {
    rootOverflow: root.style.overflow,
    bodyOverflow: body.style.overflow,
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
  };

  root.style.overflow = 'hidden';
  body.style.overflow = 'hidden';
  body.style.position = 'fixed';
  body.style.top = `-${scrollY}px`;
  body.style.left = '0';
  body.style.right = '0';
  body.style.width = '100%';

  return () => {
    root.style.overflow = previous.rootOverflow;
    body.style.overflow = previous.bodyOverflow;
    body.style.position = previous.position;
    body.style.top = previous.top;
    body.style.left = previous.left;
    body.style.right = previous.right;
    body.style.width = previous.width;
    window.scrollTo(0, scrollY);
  };
}

function Menu() {
  const [phase, setPhase] = useState<Phase>('closed');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const unlockRef = useRef<(() => void) | null>(null);
  const animationRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const id = useId();
  const expanded = phase === 'opening' || phase === 'open';

  function finishClose(restoreFocus: boolean) {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    animationRef.current = null;
    closeTimerRef.current = null;
    dialogRef.current?.close();
    unlockRef.current?.();
    unlockRef.current = null;
    setPhase('closed');
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    unlockRef.current = lockScroll();
    dialog.showModal();
    setPhase('opening');
    animationRef.current = requestAnimationFrame(() => {
      animationRef.current = null;
      setPhase('open');
    });
  }

  function closeMenu() {
    if (phase === 'closed' || phase === 'closing') return;
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    setPhase('closing');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimerRef.current = window.setTimeout(() => finishClose(true), reducedMotion ? 0 : 420);
  }

  useEffect(() => {
    return () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      unlockRef.current?.();
      unlockRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (phase === 'closed') return;
    function handleHashChange() {
      finishClose(false);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  });

  return (
    <>
      <MenuButton open={expanded} controls={id} onClick={openMenu} buttonRef={triggerRef} />
      <dialog
        className={styles.dialog}
        data-state={phase}
        id={id}
        ref={dialogRef}
        aria-label="Меню сайта"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            closeMenu();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className={styles.close}>
          <MenuButton open controls={id} onClick={closeMenu} />
        </div>
        <nav className={styles.navigation} aria-label="Основная навигация">
          <ul>
            {navigation.map((item, index) => (
              <li key={item.label} style={{ '--item-index': index } as React.CSSProperties}>
                <Link href={item.href} prefetch={false} onClick={() => finishClose(false)}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}

export default function SiteMenu() {
  const pathname = usePathname();
  return <Menu key={pathname} />;
}
