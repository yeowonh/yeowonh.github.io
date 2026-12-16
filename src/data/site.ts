/**
 * Site-wide profile data. Sourced from the LinkedIn profile
 * (linkedin.com/in/yewon-hwang-b414b32ab). Verify anything you want worded
 * differently in public.
 */

export const site = {
  name: 'Yewon Hwang',
  initials: 'YH',

  title: 'Analytics Engineer · Applied AI & Data Products',

  /** Optional line under the badge. Set to '' to hide. */
  company: 'Kakao Mobility',

  /**
   * About page body, one string per paragraph.
   * Adapted from the LinkedIn summary. Edit freely; this is your voice.
   */
  intro: [
    'I’m an Analytics Engineer at Kakao Mobility. I work with business teams to clarify the decision behind a question, choose the right metrics, and explain what the evidence supports.',
    'My goal is to make each analysis useful to the next team. I connect business terms and metrics to their data sources, then document the assumptions and exceptions we uncover so colleagues and AI assistants can reuse them.',
  ],

  url: 'https://yeowonh.github.io',

  email: 'hwyewon@gmail.com',

  location: 'Seongnam, South Korea',

  /** Sidebar status line. Set to '' to hide the row. */
  availability: 'Open to data & AI opportunities',

  links: {
    github: 'https://github.com/yeowonh',
    linkedin: 'https://www.linkedin.com/in/yewon-hwang-b414b32ab/',
    blog: 'https://ll2ll.tistory.com/',
  },

  nav: [
    { href: '/', label: 'About' },
    { href: '/resume', label: 'Resume' },
    { href: '/projects', label: 'Portfolio' },
  ],

  /** "What I'm Doing" cards on the About page. icon = key in Icon.astro */
  services: [
    {
      icon: 'network',
      title: 'Data & Knowledge Management',
      text: 'Build a shared catalog where teams can trace a metric to its source and see when its definition applies.',
    },
    {
      icon: 'sparkles',
      title: 'AI Products & Evaluation',
      text: 'Build self-service analytics tools and test whether AI answers reflect the business rules behind each question.',
    },
    {
      icon: 'database',
      title: 'Analytics Engineering',
      text: 'Model data, define trusted metrics, and design cohort, funnel, and growth analyses for better business decisions.',
    },
    {
      icon: 'server',
      title: 'Production Delivery',
      text: 'Move systems from prototype to dependable operation through APIs, observability, and structured iteration.',
    },
  ],
} as const;

export const siteKo = {
  ...site,
  title: 'Analytics Engineer · Applied AI & Data Products',
  intro: [
    'Kakao Mobility에서 일하는 Analytics Engineer입니다. 현업과 함께 어떤 결정을 내려야 하는지부터 짚고, 그 결정에 필요한 지표를 설계해 분석 결과와 해석의 한계를 설명합니다.',
    '제 목표는 한 팀이 분석하며 얻은 지식을 다음 팀의 출발점으로 만드는 것입니다. 업무 용어와 지표를 원천 데이터에 연결하고, 분석 중 확인한 예외와 판단 근거를 카탈로그에 남겨 사람과 AI가 함께 활용할 수 있게 합니다.',
  ],
  location: 'Seongnam, South Korea',
  availability: 'Open to data & AI opportunities',
  nav: [
    { href: '/', label: '소개' },
    { href: '/resume', label: '이력' },
    { href: '/projects', label: '포트폴리오' },
  ],
  services: [
    {
      icon: 'network',
      title: 'Data & Knowledge Management',
      text: '지표의 정의와 출처, 적용 조건을 한곳에서 확인할 수 있도록 전사 데이터 카탈로그를 설계합니다.',
    },
    {
      icon: 'sparkles',
      title: 'AI Products & Evaluation',
      text: '셀프서비스 분석 도구를 개발하고, AI가 질문에 맞는 업무 기준을 적용했는지 현업과 함께 검증합니다.',
    },
    {
      icon: 'database',
      title: 'Analytics Engineering',
      text: '신뢰할 수 있는 데이터 모델과 지표를 바탕으로 코호트, 퍼널, 성장 분석을 설계해 비즈니스 의사결정을 지원합니다.',
    },
    {
      icon: 'server',
      title: 'Production Delivery',
      text: '프로토타입을 안정적인 API와 운영 가능한 제품으로 전환하고, 운영 지표를 바탕으로 개선합니다.',
    },
  ],
} as const;

export type Locale = 'en' | 'ko';

export const getSite = (locale: Locale) => (locale === 'ko' ? siteKo : site);

export const localizedPath = (path: string, locale: Locale) => {
  const normalized = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  return locale === 'ko' ? (normalized === '/' ? '/ko' : `/ko${normalized}`) : normalized;
};

export const cleanPagePath = (pathname: string) => {
  const withoutHtml = pathname.replace(/\.html$/, '');
  return withoutHtml.replace(/\/$/, '') || '/';
};

export const localePathFor = (pathname: string, locale: Locale) => {
  const clean = cleanPagePath(pathname);
  const unprefixed = clean === '/ko' ? '/' : clean.replace(/^\/ko(?=\/)/, '');
  return localizedPath(unprefixed, locale);
};
