'use client';

import Image from 'next/image';
import DoubleArrow from '@/components/ui/DoubleArrow';
import { useRef, useState, type TouchEvent, type TransitionEvent } from 'react';
import styles from './Offers.module.scss';

const banners = [
  {
    src: '/images/offers/offer-1.png',
    alt: 'Техническая поддержка проектов на платформе Битрикс24',
  },
  {
    src: '/images/offers/offer-2.png',
    alt: 'Интеграция 1С и Битрикс24',
  },
  {
    src: '/images/offers/offer-3.png',
    alt: 'Партнёрская программа Direkt Ink с уровнями дохода 5, 10 и 15 процентов',
  },
];

const slides = [banners[banners.length - 1], ...banners, banners[0]];
const slideWidth = `${100 / slides.length}%`;

type NavigationRequest =
  | { type: 'step'; direction: -1 | 1 }
  | { type: 'select'; index: number };

export default function OfferCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [trackIndex, setTrackIndex] = useState(3);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const activeIndexRef = useRef(2);
  const trackIndexRef = useRef(3);
  const animationActiveRef = useRef(false);
  const navigationQueueRef = useRef<NavigationRequest[]>([]);
  const touchStartX = useRef<number | null>(null);

  function processNavigationQueue() {
    if (animationActiveRef.current) return;

    let request: NavigationRequest | undefined;
    while (navigationQueueRef.current.length > 0 && !request) {
      const nextRequest = navigationQueueRef.current.shift();
      if (!nextRequest) continue;

      if (nextRequest.type === 'select' && nextRequest.index === activeIndexRef.current) {
        continue;
      }

      request = nextRequest;
    }

    if (!request) return;

    const currentIndex = activeIndexRef.current;
    const targetIndex =
      request.type === 'step'
        ? (currentIndex + request.direction + banners.length) % banners.length
        : Math.min(Math.max(Math.trunc(request.index), 0), banners.length - 1);

    let targetTrackIndex: number;
    if (request.type === 'step') {
      targetTrackIndex = trackIndexRef.current + request.direction;
    } else if (currentIndex === banners.length - 1 && targetIndex === 0) {
      targetTrackIndex = banners.length + 1;
    } else if (currentIndex === 0 && targetIndex === banners.length - 1) {
      targetTrackIndex = 0;
    } else {
      targetTrackIndex = targetIndex + 1;
    }

    activeIndexRef.current = targetIndex;
    trackIndexRef.current = targetTrackIndex;
    animationActiveRef.current = true;
    setActiveIndex(targetIndex);
    setTrackIndex(targetTrackIndex);
  }

  function enqueueNavigation(request: NavigationRequest) {
    navigationQueueRef.current.push(request);
    processNavigationQueue();
  }

  function showPrevious() {
    enqueueNavigation({ type: 'step', direction: -1 });
  }

  function showNext() {
    enqueueNavigation({ type: 'step', direction: 1 });
  }

  function showSlide(index: number) {
    enqueueNavigation({ type: 'select', index });
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (!animationActiveRef.current) return;

    if (trackIndexRef.current === 0 || trackIndexRef.current === slides.length - 1) {
      const normalizedTrackIndex = trackIndexRef.current === 0 ? banners.length : 1;
      setTransitionEnabled(false);
      trackIndexRef.current = normalizedTrackIndex;
      setTrackIndex(normalizedTrackIndex);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          animationActiveRef.current = false;
          processNavigationQueue();
        });
      });
      return;
    }

    animationActiveRef.current = false;
    processNavigationQueue();
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX === null || endX === undefined) return;

    const distance = endX - startX;
    if (Math.abs(distance) < 40) return;

    if (distance > 0) showPrevious();
    else showNext();
  }

  return (
    <>
      <div
        className={styles.carousel}
        role="region"
        aria-label="Баннеры специальных предложений"
        aria-roledescription="карусель"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.track}
          style={{
            width: `${slides.length * 100}%`,
            transform: `translate3d(-${(trackIndex * 100) / slides.length}%, 0, 0)`,
            transitionDuration: transitionEnabled ? undefined : '0ms',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((banner, index) => {
            const isActive = index === trackIndex;
            const bannerNumber = index === 0 ? banners.length : index === slides.length - 1 ? 1 : index;

            return (
              <div
                className={styles.slide}
                key={`${banner.src}-${index}`}
                style={{ width: slideWidth }}
                role="group"
                aria-roledescription="слайд"
                aria-label={`${bannerNumber} из ${banners.length}`}
                aria-hidden={!isActive}
              >
                <Image
                  className={styles.banner}
                  src={banner.src}
                  alt={banner.alt}
                  width={3548}
                  height={1188}
                  sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1600px) calc(100vw - 80px), 1520px"
                />
              </div>
            );
          })}
        </div>
        <button
          className={`${styles.arrow} ${styles.previous}`}
          type="button"
          aria-label="Предыдущее специальное предложение"
          onClick={showPrevious}
        >
          <DoubleArrow className={styles.arrowIcon} direction="left" />
        </button>
        <button
          className={`${styles.arrow} ${styles.next}`}
          type="button"
          aria-label="Следующее специальное предложение"
          onClick={showNext}
        >
          <DoubleArrow className={styles.arrowIcon} direction="right" />
        </button>
      </div>

      <div className={styles.pagination} role="group" aria-label="Выбор предложения">
        {banners.map((banner, index) => (
          <button
            className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ''}`}
            key={banner.src}
            type="button"
            aria-label={`Показать предложение ${index + 1}`}
            aria-pressed={index === activeIndex}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
    </>
  );
}