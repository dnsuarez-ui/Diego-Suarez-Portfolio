'use client'

import Image from 'next/image'
import type { FigmaEmbed } from '@/lib/figmaEmbed'
import { useFinePointer } from '@/lib/useFinePointer'

interface CaseImageProps {
  src: string
  alt: string
  width: number
  height: number
  /** FigJam view this image opens in the EmbedModal (desktop only). */
  embedUrl?: string
  onOpenEmbed?: (embed: FigmaEmbed) => void
}

export default function CaseImage({ src, alt, width, height, embedUrl, onOpenEmbed }: CaseImageProps) {
  const isFinePointer = useFinePointer()
  const image = <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />

  if (embedUrl && onOpenEmbed && isFinePointer) {
    return (
      <button
        type="button"
        onClick={() => onOpenEmbed({ url: embedUrl, title: alt })}
        data-cursor="explore"
        className="block w-full p-0 text-left transition-opacity duration-hover ease-[ease] hover:opacity-90"
      >
        {image}
      </button>
    )
  }

  return <div data-cursor="photo">{image}</div>
}
