/**
 * Computes an individual word's reveal progress [0, 1] inside a scroll-driven editorial manifesto.
 * Pure deterministic function decoupled from DOM scroll listeners for unit testability.
 */
export function calculateManifestoWordProgress(
  wordIndex: number,
  totalWords: number,
  sectionScrollProgress: number
): number {
  if (totalWords <= 0) return 1;
  const clampedScroll = Math.max(0, Math.min(1, sectionScrollProgress));
  const clampedIndex = Math.max(0, Math.min(totalWords - 1, wordIndex));

  const windowSize = Math.max(0.14, 1 / Math.max(totalWords * 0.45, 1));
  const start = (clampedIndex / totalWords) * (1 - windowSize);
  const end = start + windowSize;

  if (clampedScroll <= start) return 0;
  if (clampedScroll >= end) return 1;
  return (clampedScroll - start) / (end - start);
}
