import { useEffect, useState } from 'react'
import type { ImgHTMLAttributes } from 'react'
import type { DemoImageAsset } from '../config/images'

type ImageAspect = 'landscape' | 'portrait' | 'square'
type ImageFit = 'cover' | 'contain'

interface StudioImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt' | 'src'> {
  image: DemoImageAsset
  aspect?: ImageAspect
  fit?: ImageFit
}

const aspectClasses: Record<ImageAspect, string> = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
}

function StudioImage({
  aspect = 'landscape',
  className = '',
  fit = 'cover',
  image,
  loading = 'lazy',
  ...props
}: StudioImageProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [image.src])

  return (
    <div className={`relative w-full overflow-hidden rounded-control bg-muted ${aspectClasses[aspect]}`}>
      {failed ? (
        <span
          aria-label={image.alt}
          className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-ink-muted"
          role="img"
        >
          Demo image unavailable
        </span>
      ) : (
        <img
          alt={image.alt}
          className={`absolute inset-0 h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
          decoding="async"
          height={image.height}
          loading={loading}
          onError={() => setFailed(true)}
          src={image.src}
          width={image.width}
          {...props}
        />
      )}
    </div>
  )
}

export default StudioImage
