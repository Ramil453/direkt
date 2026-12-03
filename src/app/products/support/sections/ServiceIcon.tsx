import { advantages, crmServices, siteServices } from '../content';

type IconName =
  | (typeof siteServices)[number]['icon']
  | (typeof crmServices)[number]['icon']
  | (typeof advantages)[number]['icon'];

export default function ServiceIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {name === 'bug' && (
        <>
          <path d="M11 12h10v10a5 5 0 0 1-10 0V12Zm2-3a3 3 0 1 1 6 0M6 14h5m10 0h5M6 20h5m10 0h5M8 26l4-4m12 4-4-4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M4 5 28 28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {name === 'edit' && (
        <>
          <path d="M25 16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="m11 21 2-6L23 5a3 3 0 0 1 4 4L17 19l-6 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}
      {name === 'settings' && (
        <>
          <path d="M11 4v3m0 8v3M4 11h3m8 0h3M6 6l2 2m6 6 2 2M16 6l-2 2m-6 6-2 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="11" r="5" stroke="currentColor" strokeWidth="3" />
          <path d="M23 15v3m0 8v3m-7-7h3m8 0h3m-12-5 2 2m6 6 2 2m0-10-2 2m-6 6-2 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="23" cy="22" r="4" stroke="currentColor" strokeWidth="2.5" />
        </>
      )}
      {name === 'clock' && (
        <>
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16 8v8l6 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {name === 'plug' && (
        <>
          <path d="M10 4v8m12-8v8M7 12h18v4a9 9 0 0 1-9 9 9 9 0 0 1-9-9v-4Zm9 13v4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {name === 'refresh' && (
        <path d="M26 12a11 11 0 0 0-19-3l-2 3m0-6v6h6M6 20a11 11 0 0 0 19 3l2-3m0 6v-6h-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {name === 'education' && (
        <path d="m3 10 13-6 13 6-13 6L3 10Zm5 3v9c4 4 12 4 16 0v-9M4 11v9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {name === 'support' && (
        <path d="M5 18v-3a11 11 0 0 1 22 0v8a4 4 0 0 1-4 4h-5M5 18v4h5v-8H5m22 4v4h-5v-8h5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {name === 'award' && (
        <>
          <path d="m8 3 5 9m11-9-5 9M6 3h7l3 6 3-6h7l-6 11h-8L6 3Z" fill="currentColor" />
          <circle cx="16" cy="21" r="8" fill="currentColor" />
          <path d="m16 16 1.4 3 3.2.4-2.3 2.2.6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.3-2.2 3.2-.4L16 16Z" fill="#202a35" />
        </>
      )}
      {name === 'lightning' && (
        <path d="M19 3 6 18h8l-1 11 13-16h-8l1-10Z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />
      )}
      {name === 'lock' && (
        <>
          <rect x="5" y="13" width="22" height="15" rx="3" fill="currentColor" />
          <path d="M10 13V9a6 6 0 0 1 12 0v4" stroke="currentColor" strokeWidth="3" />
        </>
      )}
      {name === 'chart' && (
        <path d="M5 4v23h23M9 21l6-7 5 4 7-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
