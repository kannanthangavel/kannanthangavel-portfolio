/**
 * Resolves exported Figma assets placed under src/assets/portfolio/.
 * Returns null when an asset has not been supplied yet so no 404 console errors are emitted.
 */
const portfolioAssets = import.meta.glob(
  '/src/assets/portfolio/**/*.{png,jpg,jpeg,webp,svg}',
  {
    eager: true,
    import: 'default',
  }
)

export function resolvePortfolioAsset(relativePath) {
  return portfolioAssets[`/src/assets/portfolio/${relativePath}`] || null
}
