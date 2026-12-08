// Production is indexable. Local development and Vercel previews stay noindexed
// unless indexing is explicitly enabled for testing.
export const isIndexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
  ? true
  : process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : process.env.NODE_ENV === "production";
