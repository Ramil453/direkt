export type NavItem = {
  label: string;
  /** Без href страницы пока нет — пункт выводится как подпись */
  href?: string;
  active?: boolean;
};

export type Tier = { title: string; description: string; featured?: boolean };

export type NumberedCard = { number: string; title: string; description: string };

export type Pack = {
  id: string;
  title: string;
  features: string[];
  mobileDescription: string;
  price: string;
  highlighted?: boolean;
};

export type Competency = { title: string; note?: string; icon: 'cloud' | 'bitrix' };

export type ReviewLogo = { src: string; width: number; height: number; alt: string };

export type Review = {
  initials: string;
  name: string;
  role: string;
  tag: string;
  text: string;
  logo: ReviewLogo;
  featured?: boolean;
};

export type Benefit = {
  title: string;
  description: string;
  icon: 'check' | 'bag' | 'star';
};
