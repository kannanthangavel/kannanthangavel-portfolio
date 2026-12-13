export function ProjectGallery({ items = [], columns = 2 }) {
  const gridCols =
    columns === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : columns === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 md:grid-cols-2'

  return (
    <div data-stagger-group className={`grid ${gridCols} gap-6`}>
      {items.map((item) => (
        <figure
          key={item.title}
          data-stagger-item
          className="rounded-2xl border border-[#42433D]/80 bg-[#141716] overflow-hidden flex flex-col"
        >
          <div className="p-5 sm:p-6 flex-1 bg-[#111312] border-b border-[#42433D]/50">
            {item.visual}
          </div>
          <figcaption className="p-5">
            <p className="font-display text-sm sm:text-base font-semibold text-[#FFFCE1]">
              {item.title}
            </p>
            {item.caption && (
              <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                {item.caption}
              </p>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
