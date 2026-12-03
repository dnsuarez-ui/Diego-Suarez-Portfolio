'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { MouseEvent } from 'react'
import { TagList } from '@/components/ui/Tag'
import Icon from '@/components/ui/Icon'
import { useCaseStudyNavigation } from '@/components/providers/PageTransition'

interface CaseStudyCardProps {
  number: string
  title: string
  industry: string
  year: string
  thumbnail: string
  href: string
  tags: string[]
  /** Defaults to true — set false to visually hide the row number without changing card layout (e.g. in "More work."). */
  showNumber?: boolean
  /** Defaults to true — set false to remove the role tag pills entirely, so the card collapses to its thumbnail and title (e.g. in "More work."). */
  showTags?: boolean
  /**
   * Overrides the default home → case study navigation (which records
   * `homeScrollPosition`). Pass this when the card is rendered somewhere
   * other than the home page, so that key isn't overwritten.
   */
  onNavigate?: (e: MouseEvent<HTMLAnchorElement>, href: string) => void
}

export default function CaseStudyCard({
  number,
  title,
  industry,
  year,
  thumbnail,
  href,
  tags,
  showNumber = true,
  showTags = true,
  onNavigate,
}: CaseStudyCardProps) {
  const navigateToCaseStudy = useCaseStudyNavigation()
  const handleClick = onNavigate ?? navigateToCaseStudy

  return (
    <Link
      href={href}
      onClick={(e) => handleClick(e, href)}
      data-clickable="true"
      className="group flex flex-wrap items-start gap-4 py-6 px-2 cursor-pointer hover:bg-surface transition-colors duration-hover max-md:flex-col"
    >
      <span
        aria-hidden={!showNumber}
        className={`flex w-4 shrink-0 items-center justify-center font-sans font-normal text-caption uppercase text-light-gray ${showNumber ? '' : 'invisible'}`}
      >
        {number}
      </span>

      <div className="flex flex-wrap items-center gap-8 flex-1 min-w-0 max-md:self-stretch">
        <div className="relative aspect-video flex-[0_1_min(100%,203px)] max-md:flex-[1_1_100%] overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 203px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-4 min-w-0 flex-[1_1_min(100%,200px)]">
          <h3 className="font-sans font-semibold text-headline text-off-white">{title}</h3>
          {/* Desktop: data left, pills right. Mobile: pills below the data. */}
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 max-md:flex-col max-md:items-start">
            <span className="font-sans font-normal text-body2 text-light-gray">
              {industry} • {year}
            </span>
            {showTags && <TagList tags={tags} theme="dark" />}
          </div>
        </div>
      </div>

      <span className="flex items-center justify-center w-8 h-8 shrink-0 font-sans text-headline text-off-white group-hover:text-accent-orange transition-colors duration-hover max-md:hidden">
        <Icon name="arrow-up-right" className="h-[1em] w-[1em]" />
      </span>
    </Link>
  )
}
