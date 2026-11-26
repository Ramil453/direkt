'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import styles from './ShowreelModal.module.scss';
import heroStyles from './Hero.module.scss';

const embedUrl = 'https://rutube.ru/play/embed/1e264d27d3a7735a9abd025059a4edbb/?autoplay=1';

export default function ShowreelButton() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function closeDialog() {
    setIsOpen(false);
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeDialog();
  }

  return (
    <>
      <button className={heroStyles.showreel} type="button" onClick={() => setIsOpen(true)}>
        SHOWREEL <span aria-hidden="true">»</span>
      </button>

      <dialog
        className={styles.dialog}
        ref={dialogRef}
        aria-label="Видеоролик Direkt Ink на RuTube"
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={() => setIsOpen(false)}
        onClick={handleBackdropClick}
      >
        <div className={styles.panel} onClick={(event) => event.stopPropagation()}>
          <button
            className={styles.close}
            type="button"
            aria-label="Закрыть видеоролик"
            onClick={closeDialog}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
          {isOpen && (
            <div className={styles.player}>
              <iframe
                src={embedUrl}
                title="Showreel Direkt Ink"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}