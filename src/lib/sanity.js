import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

// Sanity project IDs are lowercase a-z, 0-9, and dashes only.
// We only initialize the client when the ID is present AND valid.
export const sanityEnabled = Boolean(
  projectId &&
  /^[a-z0-9-]+$/.test(projectId)
);

export const sanityClient = sanityEnabled
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlFor(source) {
  if (!builder || !source) return { url: () => '', width: () => ({ url: () => '' }) };
  return builder.image(source);
}

// ---------- GROQ queries ----------

export async function getDrop() {
  if (!sanityEnabled) return null;
  try {
    return await sanityClient.fetch(`
      *[_type == "drop"][0] {
        state,
        message,
        releaseDate,
        releaseDateFormatted,
        object,
        material,
        dimensions,
        teaserImage,
        finalImages
      }
    `);
  } catch { return null; }
}

export async function getArchive() {
  if (!sanityEnabled) return [];
  try {
    return await sanityClient.fetch(`
      *[_type == "archiveFigure"] | order(year desc, orderRank asc) {
        _id,
        title,
        edition,
        year,
        image,
        undocumented
      }
    `);
  } catch { return []; }
}

export async function getTattoos() {
  if (!sanityEnabled) return [];
  try {
    return await sanityClient.fetch(`
      *[_type == "tattoo"] | order(year desc, orderRank asc) {
        _id,
        title,
        year,
        image,
        aspectRatio
      }
    `);
  } catch { return []; }
}

export async function getTracks() {
  if (!sanityEnabled) return [];
  try {
    return await sanityClient.fetch(`
      *[_type == "track"] | order(orderRank asc) {
        _id,
        title,
        duration,
        year
      }
    `);
  } catch { return []; }
}

export async function getSiteSettings() {
  if (!sanityEnabled) return null;
  try {
    return await sanityClient.fetch(`
      *[_type == "siteSettings"][0] {
        tattooStatement,
        tattooAvailable,
        tattooNotAvailable,
        soundArt,
        soundLinks,
        formEmail
      }
    `);
  } catch { return null; }
}
