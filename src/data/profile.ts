// Everything the portfolio shows lives in this file.
// Edit the text here; the pages pick it up automatically.
//
// Photos live in src/assets/profile/ (.jpg, .png or .webp all work):
//   hero.jpg   - wide photo behind the big headline on the home page,
//                shown in black and white. Without it: a plain grey backdrop.
//   avatar.jpg - square headshot for the round avatar in the dock.
//                Without it: the initials below.
import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/profile/{hero,avatar}.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);
const photo = (name: string) =>
  Object.entries(photos).find(([path]) => path.includes(`/${name}.`))?.[1].default;

export const heroPhoto: ImageMetadata | undefined = photo('hero');
export const avatarPhoto: ImageMetadata | undefined = photo('avatar');

import absoluteInternship from '../assets/logos/absolute-internship.jpg';
import surc from '../assets/logos/surc.jpg';
import maitresFinanceurs from '../assets/logos/les-maitre-financeurs.jpg';
import auimun from '../assets/logos/auimun.jpg';
import moncton from '../assets/logos/universite-de-moncton.png';
import hultPrize from '../assets/logos/hult-prize.jpg';
import kaoun from '../assets/logos/kaoun-international.jpg';

export const profile = {
  name: 'Hiba Lazhar',
  initials: 'HL',
  role: 'Finance & International Relations student, researcher and youth advocate',
  // Top-right blurb in the page header.
  blurb:
    'Senior Finance & International Relations student at Al Akhawayn University, building opportunities for young people in Morocco and Africa.',
  // The big scrolling line across the hero photo.
  marquee: ['Youth Advocate', 'Researcher', 'MUN Trainer', 'Finance & International Relations'],
  intro:
    "I'm a Finance and International Studies student, deeply passionate about youth development, leadership and global engagement. I support young people through research, coaching and creating spaces where they can grow.",
  introAside:
    'As a MUN Trainer and Faculty Advisor, I help students build their public speaking, critical thinking and diplomatic skills. Watching young leaders step into their voice is one of the most meaningful parts of what I do.',
  closing:
    'Always open to connecting, learning, and collaborating on youth-focused, educational, or international projects.',
  // TODO: fill these in. Anything left empty is hidden on the site.
  contact: {
    email: '',
    phone: '',
    linkedin: '', // e.g. https://www.linkedin.com/in/your-handle/
  },
};

export interface Experience {
  slug: string;
  role: string;
  org: string;
  orgNote?: string;
  employment: string;
  dates: string;
  location: string;
  logo: ImageMetadata;
  /** Logo has a full-bleed coloured background, so crop it to fill circles. */
  logoBleed?: boolean;
  /**
   * Hue of the experience's tile, 0-360 on the colour wheel (oklch).
   * The site picks the lightness for each theme, so tiles always match.
   * Keep neighbouring tiles at least ~40 apart.
   */
  hue: number;
  summary?: string;
  bullets?: string[];
  skills?: string[];
  /** Shown on the home page. */
  featured?: boolean;
}

export const experiences: Experience[] = [
  {
    slug: 'absolute-internship',
    role: 'Ambassador',
    org: 'Absolute Internship',
    employment: 'Full-time',
    dates: 'Aug 2026 – Present',
    location: 'Remote',
    logo: absoluteInternship,
    hue: 80, // gold, from the logo (90+ turns olive in dark mode)
    summary:
      "I represent Absolute Internship on my campus and across my network, helping students discover internship opportunities and get the guidance they need to apply with confidence. I share openings, answer questions about the application process, and connect students with the platform's resources, drawing on my own experience interning in Paris and my work with youth empowerment. My goal is to make the path from university to first professional experience feel clearer and more reachable for students in Morocco and beyond.",
    skills: ['Brand Ambassador Management', 'Communication'],
    featured: true,
  },
  {
    slug: 'surc',
    role: 'External Relations',
    org: 'SURC',
    orgNote: 'Student Undergrad Research Council, Al Akhawayn University',
    employment: 'Part-time',
    dates: 'Nov 2024 – Present',
    location: 'Ifrane, Morocco · On-site',
    logo: surc,
    logoBleed: true,
    hue: 265, // navy, from the logo
  },
  {
    slug: 'les-maitres-financeurs',
    role: 'Finance, Marketing & Business Development Intern',
    org: 'Les Maîtres Financeurs',
    employment: 'Internship',
    dates: 'Jun 2026 – Jul 2026',
    location: 'Paris, France · On-site',
    logo: maitresFinanceurs,
    hue: 35, // warm peach, apart from the gold tile beside it
    summary:
      'Projects at the intersection of alternative finance, market research and digital strategy.',
    bullets: [
      'Assisted with the analysis of financing cases and client projects.',
      'Researched the private credit market across Europe and evaluated opportunities for business development.',
      "Supported the company's communication strategy through LinkedIn content creation and video marketing.",
      'Contributed to the redesign and international development of the company website, including English-language content and AI-powered client tools.',
      'Performed competitive intelligence and market analysis to support strategic decision-making.',
    ],
    skills: ['Business Development', 'Market Analysis', 'Corporate Finance', 'Private Credit', 'Digital Marketing'],
    featured: true,
  },
  {
    slug: 'auimun',
    role: 'MUN Trainer',
    org: 'AUIMUN – Al Akhawayn University',
    orgNote: 'AUI Model United Nations',
    employment: 'Part-time',
    dates: 'Jan 2025 – Oct 2025',
    location: 'Ifrane, Morocco · On-site',
    logo: auimun,
    hue: 150, // UN green
    bullets: [
      'Supervised the MUN team and worked directly with the President on rules of procedure, committee management and organisational needs.',
      'Led focused training sessions on public speaking, debate strategy and MUN procedures.',
    ],
    skills: ['Supervisory Skills', 'Training'],
    featured: true,
  },
  {
    slug: 'universite-de-moncton',
    role: 'External MUN Supervisor',
    org: 'Université de Moncton',
    employment: 'Part-time',
    dates: 'Oct 2024 – Feb 2025',
    location: 'Canada · Remote',
    logo: moncton,
    hue: 225, // sky blue
    bullets: [
      'Supervised the MUN team and worked directly with the President on rules of procedure, committee management and organisational needs.',
      'Led focused training sessions on public speaking, debate strategy and MUN procedures.',
    ],
  },
  {
    slug: 'hult-prize',
    role: 'Deputy Director, Hult Prize at AUI',
    org: 'Hult Prize Foundation',
    employment: 'Full-time',
    dates: 'Sep 2024 – Feb 2025',
    location: 'On-site',
    logo: hultPrize,
    logoBleed: true,
    hue: 350, // Hult pink
    summary:
      'Worked alongside the Campus Director to lead the Hult Prize program at AUI and strengthen student engagement in social entrepreneurship.',
    bullets: [
      'Recruited and mentored student teams through ideation, pitch development and competition preparation.',
      'Organised informational workshops and campus events on global challenges and innovative problem-solving.',
      'Built partnerships with faculty and external stakeholders to expand outreach and learning opportunities.',
      'Helped empower young changemakers and promote a culture of creativity, leadership and impact.',
    ],
    skills: ['Social Entrepreneurship', 'Youth Empowerment'],
    featured: true,
  },
  {
    slug: 'kaoun-international',
    role: 'Survey Staff, GITEX Africa',
    org: 'KAOUN International',
    employment: 'Part-time',
    dates: 'May 2024',
    location: 'Marrakesh, Morocco · On-site',
    logo: kaoun,
    hue: 190, // teal
    summary:
      "Conducted on-site interviews with visitors, exhibitors and international participants to gather insights on GITEX Africa's impact on Morocco's economy.",
    bullets: [
      'Collected qualitative data and personal feedback to support market research and economic analysis.',
      'Engaged with a diverse audience, including media teams and VIP guests, keeping the survey flow smooth and communication clear.',
      'Strengthened skills in data handling, public interaction and analytical reporting in a fast-paced international event.',
    ],
  },
];

const bySlug = (slug: string) => {
  const found = experiences.find((e) => e.slug === slug);
  if (!found) throw new Error(`Unknown experience: ${slug}`);
  return found;
};

export interface SkillGroup {
  title: string;
  description: string;
  /** Organisations where this skill was put to work; shown as logo circles. */
  at?: Experience[];
  tags?: string[];
}

// Laid out in three columns on wide screens, filled top to bottom.
export const skillGroups: SkillGroup[] = [
  {
    title: 'Youth Empowerment',
    description:
      'Creating spaces where young people grow, from mentoring Hult Prize teams to guiding students toward their first internship.',
    at: [bySlug('hult-prize'), bySlug('absolute-internship'), bySlug('surc')],
  },
  {
    title: 'Finance & Market Analysis',
    description:
      "Analysing financing cases and researching Europe's private credit market at a Paris financing firm.",
    at: [bySlug('les-maitres-financeurs')],
    tags: ['Corporate Finance', 'Private Credit', 'Financing Cases', 'Competitive Intelligence'],
  },
  {
    title: 'Leadership & Training',
    description:
      'Leading training sessions, recruiting and mentoring student teams, and organising workshops and campus events.',
    tags: ['Supervisory Skills', 'Training', 'Team Mentoring', 'Event Organisation'],
  },
  {
    title: 'MUN & Public Speaking',
    description:
      'Training delegates in public speaking, debate strategy and MUN procedure, and supervising teams in Morocco and Canada.',
    at: [bySlug('auimun'), bySlug('universite-de-moncton')],
    tags: ['Public Speaking', 'Debate Strategy', 'Rules of Procedure', 'Committee Management'],
  },
  {
    title: 'Research',
    description:
      'Studying how skills, opportunities and community support shape the success of young people in Morocco and Africa.',
    at: [bySlug('surc'), bySlug('kaoun-international')],
    tags: ['Youth Development', 'Field Interviews', 'Qualitative Data', 'Analytical Reporting'],
  },
  {
    title: 'Social Entrepreneurship',
    description:
      'Supporting student teams through ideation, pitch development and competition preparation.',
    at: [bySlug('hult-prize')],
  },
  {
    title: 'Business Development & Marketing',
    description:
      'Market research, LinkedIn content, video marketing and an English-language website redesign.',
    at: [bySlug('les-maitres-financeurs'), bySlug('absolute-internship')],
    tags: ['Business Development', 'LinkedIn Content', 'Video Marketing', 'Digital Strategy'],
  },
  {
    title: 'Communication & Partnerships',
    description:
      'Representing organisations on campus and building partnerships with faculty and external stakeholders.',
    tags: ['Communication', 'Brand Ambassador Management', 'Stakeholder Partnerships', 'External Relations'],
  },
  {
    title: 'International Engagement',
    description:
      'International studies, remote work with a Canadian university, an internship in Paris and fieldwork at GITEX Africa.',
    at: [bySlug('universite-de-moncton'), bySlug('les-maitres-financeurs'), bySlug('kaoun-international')],
  },
];
