/** Free-licence photography from Unsplash, served straight from its image CDN in the size each screen needs. */
export const PHOTOS = {
  market: { id: "1785094165709-54fef69c2c4d", alt: "A busy Lagos street market seen from above, with colourful umbrellas and a yellow danfo bus" },
  skyline: { id: "1785094165599-7fe887d264d4", alt: "Towers and a crowded market street on Lagos Island in warm light" },
  trader: { id: "1641422162969-3a3d177124d5", alt: "A trader talking on her phone while carrying a basin on her head" },
  farmer: { id: "1596788068873-9ffd5cacd4c4", alt: "A farmer in a woven hat standing by his maize" },
  produce: { id: "1577116730797-5d99b71d3946", alt: "Avocados, oranges and pineapples stacked at a market stall" },
  gaming: { id: "1661347561879-c9ab77bac89f", alt: "A gamer in a headset playing at a desk lit in blue" },
  together: { id: "1645620766046-b129a9c5f658", alt: "Two people smiling at a laptop as they work together" },
  band: { id: "1615841192203-84f7b2899c0b", alt: "A brass band in bright patterned clothes playing on stage" },
  code: { id: "1693495928043-0506d65d8a56", alt: "A laptop on a desk with design and code tools open" },
  welder: { id: "1686819649144-d5592c6f0f60", alt: "A welder with his mask raised, checking a metal frame in a workshop" },
  sewing: { id: "1637997840862-9aafaf835eed", alt: "A woman at a sewing machine in a busy workshop" },
  smile: { id: "1761370980688-8438b7220d0b", alt: "A young woman in a red headscarf smiling at a market" },
} as const;
export type PhotoKey = keyof typeof PHOTOS;
export const src = (k: PhotoKey, w: number, q = 68) => `https://images.unsplash.com/photo-${PHOTOS[k].id}?auto=format&fit=crop&q=${q}&w=${w}`;
export const srcSet = (k: PhotoKey) => [480, 800, 1200, 1800].map((w) => `${src(k, w)} ${w}w`).join(", ");
