import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

/**
 * Renders an authentic asset when present in /public, and falls back to a clean,
 * aspect-locked placeholder frame without distorting proportions or using stock imagery.
 */
export function AssetFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  children,
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-[#151817] border border-[#42433D]/60 ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#191D1B] to-[#111312]">
          <div className="w-11 h-11 rounded-xl border border-[#42433D] bg-[#0E100F]/80 flex items-center justify-center mb-3 text-[#BBBAA6]">
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#FFFCE1]">
            {fallbackTitle || alt}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1 text-[11px] text-[#BBBAA6]/80 max-w-[260px]">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  )
}
