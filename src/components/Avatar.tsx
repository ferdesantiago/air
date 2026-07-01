'use client'

import { useState } from 'react'

interface AvatarProps {
  src: string
  alt: string
}

export function Avatar({ src, alt }: AvatarProps) {
  const [failed, setFailed] = useState(false)

  const initials = alt
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-brand/25 flex-shrink-0 bg-disabled">
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-brand font-semibold text-lg">
          {initials}
        </div>
      )}
    </div>
  )
}
