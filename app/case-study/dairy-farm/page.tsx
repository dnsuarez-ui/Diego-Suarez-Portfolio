'use client'

import type { ReactNode } from 'react'
import CaseStudyPageShell from '@/components/layouts/CaseStudyPageShell'
import CaseImage from '@/components/ui/CaseImage'
import Comment, { type CommentContent } from '@/components/ui/Comment'
import Bold from '@/components/ui/Bold'
import FadeUp from '@/components/ui/FadeUp'
import MoreWork from '@/components/sections/MoreWork'
import { getCaseStudy } from '@/lib/caseStudies'
import { figjamEmbedUrl } from '@/lib/figmaEmbed'

const { title, industry, year, roles, isProtected } = getCaseStudy('dairy-farm')

const overviewParagraphs: ReactNode[] = [
  <>
    I redesigned the landing page of an <Bold>established farm management platform</Bold>. The
    existing page offered little value beyond announcements and fixed shortcuts, leaving users to
    navigate the platform to find the information they needed.
  </>,
  <>
    Rather than building a complex dashboard, I focused on{' '}
    <Bold>key data, personalized shortcuts, and daily activities</Bold>. The goal was to give
    farmers a quick overview of their operation without adding unnecessary loading time or major
    backend changes.
  </>,
  <>
    Working with Product, Customer Support, developers, and farm users, I validated ideas and
    balanced user needs with technical constraints to{' '}
    <Bold>create a lightweight, familiar, and more useful experience</Bold>.
  </>,
  'All work shown is real project work. No portfolio recreations.',
]

const wireframesComment: CommentContent = {
  text: 'I used low- and mid-fidelity wireframes to explore ideas and review them with Product and Customer Support. We iterated together until we found a direction worth taking further.',
}

const testingComment: CommentContent = {
  lead: 'Testing and refinement:',
  text: 'I turned the wireframes into a testable design and reviewed it with farm users, refining the layout, key data, shortcuts, and daily activities based on their feedback.',
}

const personalizedComment: CommentContent = {
  lead: 'Personalized access:',
  text: 'Users can customize shortcuts around their daily workflows. Drawers provide a quick look at key data, with direct access to the relevant sections when they need more detail.',
}

const FIGJAM_BOARD = '3hhCjLMyG9YVFcYW7CPKjA/Diego-Suarez---Portfolio---CS-Private-'

const oldPageEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '42-5985')
const wireframesEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '42-5986')
const newPageEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '42-5987')
const flowEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '42-5988')

export default function DairyFarmCaseStudyPage() {
  return (
    <CaseStudyPageShell
      title={title}
      industry={industry}
      year={year}
      roles={roles}
      tools="Figma · FigJam"
      overviewParagraphs={overviewParagraphs}
      isProtected={isProtected}
    >
      {(openEmbed) => (
        <div className="flex flex-col gap-8 pt-[34px] md:pt-0">
          <FadeUp delay={0.1}>
            <CaseImage
              src="/images/case-study/dairy-farm/dairy-farm-old-page.webp"
              alt="Original landing page annotated with its hierarchy, action and content problems"
              width={1930}
              height={1362}
              embedUrl={oldPageEmbedUrl}
              onOpenEmbed={openEmbed}
            />
          </FadeUp>

          <div className="flex flex-col gap-4">
            <FadeUp>
              <Comment lead={wireframesComment.lead}>{wireframesComment.text}</Comment>
            </FadeUp>
            <FadeUp delay={0.08}>
              <CaseImage
                src="/images/case-study/dairy-farm/dairy-farm-wireframes.webp"
                alt="Low- and mid-fidelity wireframes exploring the new landing page"
                width={1930}
                height={941}
                embedUrl={wireframesEmbedUrl}
                onOpenEmbed={openEmbed}
              />
            </FadeUp>
          </div>

          <div className="flex flex-col gap-4">
            <FadeUp>
              <Comment lead={testingComment.lead}>{testingComment.text}</Comment>
            </FadeUp>
            <FadeUp delay={0.08}>
              <CaseImage
                src="/images/case-study/dairy-farm/dairy-farm-new-page.webp"
                alt="Redesigned landing page with key data, worklists, messages and the week ahead"
                width={1930}
                height={1846}
                embedUrl={newPageEmbedUrl}
                onOpenEmbed={openEmbed}
              />
            </FadeUp>
          </div>

          <div className="flex flex-col gap-4">
            <FadeUp>
              <Comment lead={personalizedComment.lead}>{personalizedComment.text}</Comment>
            </FadeUp>
            <FadeUp delay={0.08}>
              <CaseImage
                src="/images/case-study/dairy-farm/dairy-farm-flow.webp"
                alt="Flow for customizing quick actions and opening a key data drawer"
                width={1930}
                height={3223}
                embedUrl={flowEmbedUrl}
                onOpenEmbed={openEmbed}
              />
            </FadeUp>
          </div>

          <FadeUp>
            <MoreWork currentSlug="dairy-farm" />
          </FadeUp>
        </div>
      )}
    </CaseStudyPageShell>
  )
}
