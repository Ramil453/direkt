import type { benefits } from '../content';

type IconName = (typeof benefits)[number]['icon'];

export default function BenefitIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {name === 'savings' && (
        <>
          <path d="M7 16c0-6 5-10 13-10 3 0 6 .8 8 2l4-2v7l3 2v8l-4 1c-1 3-3 5-5 6v4h-5v-3h-6v3h-5v-5c-3-2-5-5-5-9H3v-4h4Z" fill="currentColor" />
          <circle cx="27" cy="16" r="1.5" fill="#07111c" />
          <path d="M16 4h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {name === 'lightning' && <path d="M12 3h16l-4 11h9L14 37l4-16H9l3-18Z" fill="currentColor" />}
      {name === 'scales' && (
        <>
          <path d="M20 6v27M8 9h24M11 33h18M10 10 4 22h12l-6-12Zm20 0-6 12h12l-6-12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 22c0 3 2 5 6 5s6-2 6-5M24 22c0 3 2 5 6 5s6-2 6-5" stroke="currentColor" strokeWidth="3" />
          <circle cx="20" cy="8" r="4" fill="currentColor" />
        </>
      )}
      {name === 'heart' && (
        <>
          <path d="M20 34S4 24 4 14c0-8 10-11 16-4 6-7 16-4 16 4 0 10-16 20-16 20Z" fill="currentColor" />
          <circle cx="29" cy="28" r="9" fill="#07111c" />
          <circle cx="29" cy="28" r="7" fill="currentColor" />
          <path d="m25.5 28 2.5 2.5 4-5" stroke="#07111c" strokeWidth="2" />
        </>
      )}
      {name === 'people' && (
        <>
          <circle cx="20" cy="15" r="6" fill="currentColor" />
          <circle cx="7" cy="11" r="5" fill="currentColor" />
          <circle cx="33" cy="11" r="5" fill="currentColor" />
          <path d="M7 19c-4 0-6 3-6 7h8c0-3 2-6 4-7H7Zm26 0c4 0 6 3 6 7h-8c0-3-2-6-4-7h6ZM7 35c0-7 5-11 13-11s13 4 13 11H7Z" fill="currentColor" />
        </>
      )}
      {name === 'briefcase' && (
        <>
          <rect x="4" y="12" width="32" height="23" rx="4" fill="currentColor" />
          <path d="M14 12V8c0-2 1-3 3-3h6c2 0 3 1 3 3v4M4 22h32" stroke="currentColor" strokeWidth="3" />
          <path d="M17 22h6v4h-6z" fill="#07111c" />
        </>
      )}
    </svg>
  );
}
