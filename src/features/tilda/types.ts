export type DirectionLink = {
  label: string;
  /** Без href пункт рендерится как неактивная подпись: страницы пока нет */
  href?: string;
  active?: boolean;
};

export type Tier = { title: string; description: string; featured?: boolean };

export type AppBlock = { title: string; description: string };

export type NumberedCard = { number: string; title: string; description: string };

export type Stage = {
  title: string;
  /** Название этапа в мобильном макете, если отличается от десктопного */
  mobileTitle?: string;
  description?: string;
};

export type PackageDetails = { about: string; term: string; result: string };

export type Pack = {
  id: string;
  title: string;
  highlighted?: boolean;
  features?: string[];
  price?: string;
  details?: PackageDetails;
  action: { label: string; href: string };
  /** Контент карточки в мобильном макете (до 760px) */
  mobile: { description: string; price: string; actionLabel: string };
};

export type PartnerBadge = { logo: string; width: number; height: number; name: string; note?: string };

/** yes — есть, no — нет, option — за дополнительную плату/по запросу */
export type Mark = 'yes' | 'no' | 'option';

export type ComparisonRow = {
  label: string;
  /** Значения в порядке колонок comparisonPackages */
  values: [Mark, Mark, Mark, Mark];
};

export type Review = {
  initials: string;
  name: string;
  role: string;
  tag: string;
  text: string;
  featured?: boolean;
  /** В мобильном макете скрыт под кнопкой «Смотреть еще» */
  mobileMore?: boolean;
};

export type Benefit = {
  title: string;
  description: string;
  icon: 'check' | 'bag' | 'star';
};
