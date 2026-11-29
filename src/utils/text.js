/**
 * Shortens `text` to at most `max` characters at a word boundary, adding "…".
 * Used for meta descriptions (search engines cut off around 155–160 chars).
 */
export const truncate = (text, max = 155) => {
  if (!text || text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—–-]+$/, '')}…`;
};
