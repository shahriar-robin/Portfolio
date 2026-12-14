/**
 * Site-wide copy and settings (INST.md §5).
 * Components read from here so copy changes never touch markup.
 * Items marked TODO are placeholders the owner will replace.
 */

import robinPhoto from '@/assets/img/robin.jpg';
import robinCutout from '@/assets/img/robin-cutout-full.png';
import robinStroke from '@/assets/img/robin-stroke-full.png';
import robinEdge from '@/assets/img/robin-edge-full.png';

/** A run of text where `{ em }` parts render in the Fraunces italic accent. */
export type RichText = ReadonlyArray<string | { em: string }>;

export const site = {
  name: 'Shahriar Alam Robin',
  wordmark: 'robin.',
  title: 'Shahriar Alam Robin — iOS Engineer',
  description:
    'iOS engineer with 6 years of Swift and 20+ apps on the App Store. I design, build and ship subscription apps end to end.',
  email: 'shahriaralamrobin@gmail.com',
  cvUrl: '/cv.pdf', // TODO: add public/cv.pdf
  locale: 'en-US',
} as const;

export const nav = {
  status: 'Open to new projects',
  links: [
    { label: 'Work', href: '/#work' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
  ],
  cta: { label: "Let's talk", href: '/#contact' },
} as const;

export const marquee = {
  text: 'SHAHRIAR ALAM ROBIN',
  separator: '✦',
} as const;

export const hero = {
  eyebrow: { role: 'iOS Engineer', location: 'Beaumont, TX' },
  headline: ['I build iOS apps people ', { em: 'keep' }, ' opening.'] satisfies RichText,
  intro:
    "I'm Shahriar Alam Robin, an iOS developer with 6 years of Swift and 20+ apps live on the App Store. I design, build and ship subscription apps end to end.",
  primaryCta: { label: 'See my apps', href: '#work' },
  secondaryCta: { label: 'Download CV', href: site.cvUrl },
  nowBuilding: { label: 'Now building', value: 'Video Splitter + AI' },
  photo: {
    // Original headshot, backdrop recolored to terracotta (#C95F48). The intro's
    // opening "plate" state reproduces it from the cut-out on a terracotta plate.
    original: robinPhoto,
    // Sticker layers: 1254px square transparent PNGs, all aligned to one frame.
    cutout: robinCutout, // the subject
    stroke: robinStroke, // white silhouette ~13px larger, behind the cut-out
    edge: robinEdge, // thin outline ring, mask for the intro light sweep
    alt: 'Portrait of Shahriar Alam Robin',
  },
} as const;

/** Hero stats: the plain row (mobile, reduced motion, no JS). */
export const stats = [
  { value: '20+', label: 'apps shipped' },
  { value: '6 yrs', label: 'writing Swift' },
  { value: "MS '26", label: 'Eng. Management' },
] as const;

export type CubeTone = 'ink' | 'terracotta' | 'paper' | 'eucalyptus';

/**
 * Faces of the desktop 3D stats cube, in rotation order. Tones alternate so
 * terracotta and eucalyptus are never adjacent faces.
 */
export const cubeFaces: ReadonlyArray<{ value: string; label: string; tone: CubeTone }> = [
  { ...stats[0], tone: 'ink' },
  { ...stats[1], tone: 'terracotta' },
  { ...stats[2], tone: 'paper' },
  // TODO: replace with a real App Store number (average rating or total downloads).
  { value: '★', label: 'App Store', tone: 'eucalyptus' },
];

export const skills = [
  'SwiftUI',
  'UIKit',
  'StoreKit 2',
  'Swift Concurrency',
  'WidgetKit',
  'Core Data',
  'App Store launch',
] as const;

export const work = {
  title: 'Recent projects',
  intro:
    "What I've been building lately: apps, websites, AI automation for small businesses, and a little web game.",
} as const;

export const services = {
  title: 'What I do',
  items: [
    {
      number: '01',
      title: 'iOS app development',
      body: 'Native Swift apps with SwiftUI and UIKit, from the first screen to App Store release.',
    },
    {
      number: '02',
      title: 'Subscriptions that convert',
      body: 'Paywalls, StoreKit 2, free trials and analytics, built to grow recurring revenue.',
    },
    {
      number: '03',
      title: 'Launch and growth',
      body: 'App Store listing, review, and steady improvements after launch.',
    },
  ],
} as const;

export const about = {
  title: ['Six years of ', { em: 'shipping.' }] satisfies RichText,
  body: 'I started building iOS apps in Dhaka and now work from Beaumont, Texas. I care about apps that feel native, load fast, and earn their place on the home screen.',
  timeline: [
    { when: 'Now', what: 'Building my own subscription apps' },
    { when: '2026', what: "Master's in Engineering Management, Software and AI focus" },
    {
      when: 'Before',
      what: 'iOS Developer at Appnap Technologies, Dhaka. Shipped about 20 App Store apps',
    },
  ],
} as const;

export const contact = {
  /** Each entry renders on its own line. */
  titleLines: [['Got an app idea?'], ["Let's ", { em: 'build' }, ' it.']] satisfies RichText[],
  copyLabel: 'Copy email',
  copiedLabel: 'Copied',
} as const;

export const socials = [
  { label: 'GitHub', href: '#' }, // TODO: GitHub URL
  { label: 'LinkedIn', href: '#' }, // TODO: LinkedIn URL
  { label: 'App Store', href: '#' }, // TODO: App Store developer page URL
] as const;

export const footer = {
  copyright: `© 2026 ${site.name}`,
} as const;
