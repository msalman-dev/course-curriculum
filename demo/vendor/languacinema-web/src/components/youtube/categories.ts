// YouTube video categories as stored by the API (the server's enum). Labels live in
// messages (youtube.categories.*); an unknown value is shown as it is.
export const VIDEO_CATEGORIES = [
  'Advertisements',
  'Stories',
  'News',
  'Music',
  'Podcasts',
  'Movies',
  'TV Shows',
  'Tutorials',
  'Interviews',
  'Comedy',
  'Documentary',
  'Education',
  'Entertainment',
  'Other',
] as const;

export type VideoCategory = (typeof VIDEO_CATEGORIES)[number];

export const isKnownCategory = (c: string): c is VideoCategory => (VIDEO_CATEGORIES as readonly string[]).includes(c);
