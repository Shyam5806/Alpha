import { memo, useState, useCallback } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import clsx from 'clsx'

interface ImageCarouselProps {
  images: string[]
  alt: string
}

function ImageCarouselBase({ images, alt }: ImageCarouselProps) {
  const [active, setActive] = useState(0)
  const safeImages = images.length ? images : ['']

  const goPrev = useCallback(() => {
    setActive((i) => (i === 0 ? safeImages.length - 1 : i - 1))
  }, [safeImages.length])

  const goNext = useCallback(() => {
    setActive((i) => (i === safeImages.length - 1 ? 0 : i + 1))
  }, [safeImages.length])

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
        <img src={safeImages[active]} alt={`${alt} — image ${active + 1}`} className="h-full w-full object-cover" />
        {safeImages.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 shadow-md hover:bg-white dark:bg-slate-900/90 dark:text-slate-200"
              aria-label="Previous image"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 shadow-md hover:bg-white dark:bg-slate-900/90 dark:text-slate-200"
              aria-label="Next image"
            >
              <FiChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-thin">
          {safeImages.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={clsx(
                'h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-2 transition',
                i === active ? 'ring-indigo-600' : 'ring-transparent opacity-70 hover:opacity-100'
              )}
              aria-label={`View image ${i + 1}`}
            >
              <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export const ImageCarousel = memo(ImageCarouselBase)
