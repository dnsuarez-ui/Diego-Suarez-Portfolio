import Image from 'next/image'
import type { ReactNode } from 'react'

/** Page-local data for one Figma-style comment, rendered with <Comment lead={…}>{text}</Comment>. */
export interface CommentContent {
  lead?: string
  text: string
}

interface CommentProps {
  lead?: string
  children: ReactNode
}

export default function Comment({ lead, children }: CommentProps) {
  return (
    <div className="flex w-full items-start gap-2 rounded-[16px_16px_16px_0px] border border-border-light bg-cs-bg p-3 shadow-comment">
      <Image
        src="/images/profile-picture.webp"
        alt="Diego Suarez"
        width={64}
        height={64}
        className="h-8 w-8 shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-col gap-1 font-sans text-body3 text-pure-black">
        <p>
          <span className="font-semibold">Diego Suarez</span>{' '}
          <span className="text-light-gray">/ Digital Product Design</span>
        </p>
        <p>
          {lead && `${lead} `}
          {children}
        </p>
      </div>
    </div>
  )
}
