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

const { title, industry, year, roles, isProtected } = getCaseStudy('rental-modernization-2')

const overviewParagraphs: ReactNode[] = [
  <>
    I joined to <Bold>improve the booking experience</Bold> and{' '}
    <Bold>increase conversion</Bold> across the platform. I dug into user feedback, mapped the
    existing flows, and worked closely with different teams to understand what was really
    happening behind the numbers, where the experience felt{' '}
    <Bold>heavy, outdated, and inconsistent</Bold> between mobile and desktop.
  </>,
  <>
    I shipped many improvements throughout the project. These are three of the most impactful:
    making <Bold>filters actually usable</Bold>, adding a <Bold>stepper</Bold> that gives clarity
    to the buying flow, and building a <Bold>consistent visual system</Bold> for promotions.
  </>,
]

const filterExperienceComment: CommentContent = {
  lead: 'A consistent filter experience:',
  text: 'Desktop and mobile had different layouts and behaviors. I unified both into a coherent system and made selected filters easier to identify.',
}

const filterInterdependencyComment: CommentContent = {
  lead: 'Filter logic:',
  text: 'Filters depend on each other. Selecting a sports car, for example, should disable options like 9+ luggage. I reworked these dependencies to make the filtering logic consistent and intuitive.',
}

const stepperFrictionComment: CommentContent = {
  lead: 'A clearer booking flow:',
  text: 'The desktop experience lacked a stepper, forcing users to restart to change previous selections. I introduced a stepper to give users control over their progress.',
}

const stepperDetailComment: CommentContent = {
  lead: 'Progress without losing context:',
  text: 'The stepper keeps previous selections visible and editable without losing progress. A live price breakdown updates as extras, promotions, and payment methods change, keeping users informed throughout the booking.',
}

const promotionsComment: CommentContent = {
  lead: 'A better Deals experience:',
  text: 'Despite high traffic, the page had low conversion and lacked visual hierarchy. I standardized promotion formats and built reusable templates for Marketing, making deals easier to scan and more focused on driving action.',
}

const FIGJAM_BOARD = '3hhCjLMyG9YVFcYW7CPKjA/Diego-Suarez---Portfolio---CS-Private-'

const filterEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '3-6783')
const stepsEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '3-5309')
const dealsEmbedUrl = figjamEmbedUrl(FIGJAM_BOARD, '3-5117')

export default function RentalModernization2CaseStudyPage() {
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
      {(openEmbed) => (
        <div className="flex flex-col gap-8 pt-[34px] md:pt-0">
          <div className="flex flex-col gap-8">
            <FadeUp>
              <h2 className="font-sans font-bold text-headline text-pure-black">
                Filters that actually work
              </h2>
            </FadeUp>
            <div className="flex flex-col gap-4">
              <FadeUp delay={0.08}>
                <Comment lead={filterExperienceComment.lead}>{filterExperienceComment.text}</Comment>
              </FadeUp>
              <FadeUp delay={0.16}>
                <CaseImage
                  src="/images/case-study/rental-modernization-2/rental-modernization-2-filter-header.webp"
                  alt="Unified filter header design bringing desktop and mobile into a single system"
                  width={1930}
                  height={725}
                />
              </FadeUp>
            </div>
            <div className="flex flex-col gap-4">
              <FadeUp delay={0.24}>
                <Comment lead={filterInterdependencyComment.lead}>{filterInterdependencyComment.text}</Comment>
              </FadeUp>
              <FadeUp delay={0.32}>
                <CaseImage
                  src="/images/case-study/rental-modernization-2/rental-modernization-2-filter.webp"
                  alt="Filter interdependency logic showing options that disable one another"
                  width={1930}
                  height={1936}
                  embedUrl={filterEmbedUrl}
                  onOpenEmbed={openEmbed}
                />
              </FadeUp>
            </div>
          </div>

          <div className="h-px w-full bg-border-light" />

          <div className="flex flex-col gap-8">
            <FadeUp>
              <h2 className="font-sans font-bold text-headline text-pure-black">
                A clear path to checkout.
              </h2>
            </FadeUp>
            <div className="flex flex-col gap-4">
              <FadeUp delay={0.08}>
                <Comment lead={stepperFrictionComment.lead}>{stepperFrictionComment.text}</Comment>
              </FadeUp>
              <FadeUp delay={0.16}>
                <CaseImage
                  src="/images/case-study/rental-modernization-2/rental-modernization-2-steps-header.webp"
                  alt="Booking flow stepper header giving users control over their progress"
                  width={1930}
                  height={800}
                />
              </FadeUp>
            </div>
            <div className="flex flex-col gap-4">
              <FadeUp delay={0.24}>
                <Comment lead={stepperDetailComment.lead}>{stepperDetailComment.text}</Comment>
              </FadeUp>
              <FadeUp delay={0.32}>
                <CaseImage
                  src="/images/case-study/rental-modernization-2/rental-modernization-2-steps.webp"
                  alt="Stepper detail showing editable steps and a live price breakdown"
                  width={1930}
                  height={1340}
                  embedUrl={stepsEmbedUrl}
                  onOpenEmbed={openEmbed}
                />
              </FadeUp>
            </div>
          </div>

          <div className="h-px w-full bg-border-light" />

          <div className="flex flex-col gap-8">
            <FadeUp>
              <h2 className="font-sans font-bold text-headline text-pure-black">
                Promotions that sell. Before → After
              </h2>
            </FadeUp>
            <div className="flex flex-col gap-4">
              <FadeUp delay={0.08}>
                <Comment lead={promotionsComment.lead}>{promotionsComment.text}</Comment>
              </FadeUp>
              <FadeUp delay={0.16}>
                <CaseImage
                  src="/images/case-study/rental-modernization-2/rental-modernization-2-deals.webp"
                  alt="Before and after comparison of the redesigned promotions page"
                  width={1930}
                  height={2555}
                  embedUrl={dealsEmbedUrl}
                  onOpenEmbed={openEmbed}
                />
              </FadeUp>
            </div>
          </div>

          <FadeUp>
            <MoreWork currentSlug="rental-modernization-2" />
          </FadeUp>
        </div>
      )}
    </CaseStudyPageShell>
  )
}
