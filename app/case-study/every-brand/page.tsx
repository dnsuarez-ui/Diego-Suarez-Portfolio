'use client'

import type { ReactNode } from 'react'
import CaseStudyPageShell from '@/components/layouts/CaseStudyPageShell'
import CaseImage from '@/components/ui/CaseImage'
import Comment from '@/components/ui/Comment'
import Bold from '@/components/ui/Bold'
import FadeUp from '@/components/ui/FadeUp'
import BrandSwitcher, { type Brand } from '@/components/ui/BrandSwitcher'
import type { CssVariableGroup } from '@/components/ui/CssVariablesCode'
import MoreWork from '@/components/sections/MoreWork'
import { getCaseStudy } from '@/lib/caseStudies'

const { title, industry, year, roles, isProtected } = getCaseStudy('every-brand')

const overviewParagraphs: ReactNode[] = [
  <>
    I joined the product team to turn a <Bold>proof of concept into a product ready to sell</Bold>.
    The existing experience was functional but complex and hard to understand, making it difficult
    to communicate the product and build trust with potential clients.
  </>,
  <>
    I redesigned the experience around a{' '}
    <Bold>clearer structure, stronger hierarchy, and a more trustworthy UI</Bold>, while
    introducing a white label design system that could adapt to different brands with minimal
    changes. I brought developers into the process to explore the best way to build a flexible
    brand layer for colors, type, and logos, keeping the core product stable and new brand versions
    easy to implement.
  </>,
  'All work shown is real project work. No portfolio recreations.',
]

// The CSS values below are the brands' own colors, shown as text in the code
// panel — content, not styling.

const STATIC_COLORS: CssVariableGroup = {
  comment: 'Static Colors',
  variables: [
    { name: '--bg-light', value: '#FAFAFA' },
    { name: '--text-light-primary', value: '#383838' },
    { name: '--text-light-secondary', value: '#4A4A4A' },
  ],
}

// Every brand lists the same four screens in the same order: login, email,
// dashboard, documents.
const brands: Brand[] = [
  {
    id: 'wireframes',
    label: 'Wireframes',
    bordered: true,
    css: [
      {
        comment: 'Brand Colors',
        variables: [
          { name: '--bg-brand', value: '#1E1E1E' },
          { name: '--text-brand-primary', value: '#A0A0A0' },
          { name: '--text-brand-secondary', value: '#FFFFFF' },
        ],
      },
      STATIC_COLORS,
      { comment: 'Brand CTA', variables: [{ name: '--cta-brand-bg', value: '#555555' }] },
    ],
    screens: [
      {
        id: 'login',
        src: '/images/case-study/every-brand/every-brand-wireframe-login.webp',
        alt: 'Wireframe login screen',
        width: 1200,
        height: 838,
      },
      {
        id: 'email',
        src: '/images/case-study/every-brand/every-brand-wireframe-email.webp',
        alt: 'Wireframe welcome email',
        width: 1200,
        height: 838,
      },
      {
        id: 'dashboard',
        src: '/images/case-study/every-brand/every-brand-wireframe-dashboard.webp',
        alt: 'Wireframe account dashboard',
        width: 1200,
        height: 1118,
      },
      {
        id: 'docs',
        src: '/images/case-study/every-brand/every-brand-wireframe-docs.webp',
        alt: 'Wireframe documents page',
        width: 1200,
        height: 1118,
      },
    ],
  },
  {
    id: 'walmart',
    label: 'Walmart',
    css: [
      {
        comment: 'Brand Colors',
        variables: [
          { name: '--bg-brand', value: '#041F41' },
          { name: '--text-brand-primary', value: '#0071CE' },
          { name: '--text-brand-secondary', value: '#FFFFFF' },
        ],
      },
      STATIC_COLORS,
      { comment: 'Brand CTA', variables: [{ name: '--cta-brand-bg', value: '#0071CE' }] },
    ],
    screens: [
      {
        id: 'login',
        src: '/images/case-study/every-brand/every-brand-walmart-login.webp',
        alt: 'Walmart login screen',
        width: 1200,
        height: 838,
      },
      {
        id: 'email',
        src: '/images/case-study/every-brand/every-brand-walmart-email.webp',
        alt: 'Walmart welcome email',
        width: 1200,
        height: 838,
      },
      {
        id: 'dashboard',
        src: '/images/case-study/every-brand/every-brand-walmart-dashboard.webp',
        alt: 'Walmart account dashboard',
        width: 1200,
        height: 1118,
      },
      {
        id: 'docs',
        src: '/images/case-study/every-brand/every-brand-walmart-docs.webp',
        alt: 'Walmart documents page',
        width: 1200,
        height: 1118,
      },
    ],
  },
  {
    id: 'starbucks',
    label: 'Starbucks',
    css: [
      {
        comment: 'Brand Colors',
        variables: [
          { name: '--bg-brand', value: '#1E3932' },
          { name: '--text-brand-primary', value: '#00754A' },
          { name: '--text-brand-secondary', value: '#FFFFFF' },
        ],
      },
      STATIC_COLORS,
      { comment: 'Brand CTA', variables: [{ name: '--cta-brand-bg', value: '#00754A' }] },
    ],
    screens: [
      {
        id: 'login',
        src: '/images/case-study/every-brand/every-brand-starbucks-login.webp',
        alt: 'Starbucks login screen',
        width: 1200,
        height: 838,
      },
      {
        id: 'email',
        src: '/images/case-study/every-brand/every-brand-starbucks-email.webp',
        alt: 'Starbucks welcome email',
        width: 1200,
        height: 838,
      },
      {
        id: 'dashboard',
        src: '/images/case-study/every-brand/every-brand-starbucks-dashboard.webp',
        alt: 'Starbucks account dashboard',
        width: 1200,
        height: 1118,
      },
      {
        id: 'docs',
        src: '/images/case-study/every-brand/every-brand-starbucks-docs.webp',
        alt: 'Starbucks documents page',
        width: 1200,
        height: 1118,
      },
    ],
  },
  {
    id: 'spotify',
    label: 'Spotify',
    css: [
      {
        comment: 'Brand Colors',
        variables: [
          { name: '--bg-brand', value: '#191414' },
          { name: '--text-brand-primary', value: '#1DB954' },
          { name: '--text-brand-secondary', value: '#FFFFFF' },
        ],
      },
      STATIC_COLORS,
      { comment: 'Brand CTA', variables: [{ name: '--cta-brand-bg', value: '#1DB954' }] },
    ],
    screens: [
      {
        id: 'login',
        src: '/images/case-study/every-brand/every-brand-spotify-login.webp',
        alt: 'Spotify login screen',
        width: 1200,
        height: 838,
      },
      {
        id: 'email',
        src: '/images/case-study/every-brand/every-brand-spotify-email.webp',
        alt: 'Spotify welcome email',
        width: 1200,
        height: 838,
      },
      {
        id: 'dashboard',
        src: '/images/case-study/every-brand/every-brand-spotify-dashboard.webp',
        alt: 'Spotify account dashboard',
        width: 1200,
        height: 1118,
      },
      {
        id: 'docs',
        src: '/images/case-study/every-brand/every-brand-spotify-docs.webp',
        alt: 'Spotify documents page',
        width: 1200,
        height: 1118,
      },
    ],
  },
  {
    id: 'compass',
    label: 'Compass',
    css: [
      {
        comment: 'Brand Colors',
        variables: [
          { name: '--bg-brand', value: '#001654' },
          { name: '--text-brand-primary', value: '#0071CE' },
          { name: '--text-brand-secondary', value: '#FFFFFF' },
        ],
      },
      STATIC_COLORS,
      { comment: 'Brand CTA', variables: [{ name: '--cta-brand-bg', value: '#0071CE' }] },
    ],
    screens: [
      {
        id: 'login',
        src: '/images/case-study/every-brand/every-brand-compass-login.webp',
        alt: 'Compass login screen',
        width: 1200,
        height: 838,
      },
      {
        id: 'email',
        src: '/images/case-study/every-brand/every-brand-compass-email.webp',
        alt: 'Compass welcome email',
        width: 1200,
        height: 838,
      },
      {
        id: 'dashboard',
        src: '/images/case-study/every-brand/every-brand-compass-dashboard.webp',
        alt: 'Compass account dashboard',
        width: 1200,
        height: 1118,
      },
      {
        id: 'docs',
        src: '/images/case-study/every-brand/every-brand-compass-docs.webp',
        alt: 'Compass documents page',
        width: 1200,
        height: 1118,
      },
    ],
  },
]

export default function EveryBrandCaseStudyPage() {
  return (
    <CaseStudyPageShell
      title={title}
      industry={industry}
      year={year}
      roles={roles}
      tools="Figma · Miro"
      overviewParagraphs={overviewParagraphs}
      isProtected={isProtected}
    >
      {() => (
        <div className="flex flex-col gap-8 pt-[34px] md:pt-0">
          <FadeUp delay={0.1}>
            <CaseImage
              src="/images/case-study/every-brand/every-brand-header.webp"
              alt="Starbucks-branded Wealth Program dashboard over the white label base"
              width={1930}
              height={1086}
            />
          </FadeUp>

          <FadeUp>
            <Comment lead="Branding & Development:">
              Worked with developers to build a flexible brand layer. Each brand can be applied using
              just a few CSS variables. <Bold>Switch brands below to see it.</Bold>
            </Comment>
          </FadeUp>

          <FadeUp>
            <BrandSwitcher brands={brands} label="Brand" />
          </FadeUp>

          <FadeUp>
            <MoreWork currentSlug="every-brand" />
          </FadeUp>
        </div>
      )}
    </CaseStudyPageShell>
  )
}
