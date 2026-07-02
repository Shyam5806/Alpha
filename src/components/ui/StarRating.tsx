import { memo } from 'react'
import { FiStar } from 'react-icons/fi'

interface StarRatingProps {
  rating: number
  size?: number
  showValue?: boolean
}

function StarRatingBase({ rating, size = 14, showValue = true }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${rating.toFixed(2)} out of 5`}>
      <FiStar size={size} className="fill-amber-400 text-amber-400" />
      {showValue && <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{rating.toFixed(2)}</span>}
    </div>
  )
}

export const StarRating = memo(StarRatingBase)
