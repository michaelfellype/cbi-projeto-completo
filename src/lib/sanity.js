const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID?.trim();
const DATASET = import.meta.env.VITE_SANITY_DATASET?.trim() || "production";
const API_VERSION = "2024-01-01";
const VALID_COLORS = new Set(["orange", "gold", "blue"]);

const NEWS_QUERY = `*[_type == "eventPost"] | order(coalesce(publishedAt, _createdAt) desc)[0...6] {
  "id": _id,
  category,
  title,
  event,
  color,
  excerpt,
  description,
  "cover": cover.asset->url,
  "gallery": gallery[]{
    "src": asset->url,
    "alt": alt
  }
}`;

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"] | order(_updatedAt desc)[0] {
  admissionsBadge,
  heroCaptionTitle,
  heroCaptionHighlight,
  "heroCoverUrl": heroCover.asset->url,
  "heroCoverAlt": heroCover.alt
}`;

const STRUCTURE_QUERY = `*[_type == "structurePhoto"] | order(coalesce(order, 99) asc, _createdAt desc)[0...8] {
  "id": _id,
  title,
  category,
  description,
  "src": image.asset->url,
  "alt": image.alt
}`;

const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(coalesce(order, 99) asc, _createdAt desc)[0...6] {
  "id": _id,
  name,
  segment,
  quote
}`;

export function isSanityConfigured() {
  return Boolean(PROJECT_ID);
}

function withImageParams(url, width) {
  if (!url) return "";
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}w=${width}&auto=format&q=82`;
}

async function querySanity(query, signal) {
  if (!PROJECT_ID) return null;

  const endpoint =
    `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${encodeURIComponent(DATASET)}` +
    `?query=${encodeURIComponent(query)}`;

  const response = await fetch(endpoint, { signal });
  if (!response.ok) {
    throw new Error(`Sanity request failed: ${response.status}`);
  }

  const payload = await response.json();
  return payload?.result ?? null;
}

export async function fetchSanityNews(signal) {
  const result = await querySanity(NEWS_QUERY, signal);
  const rows = Array.isArray(result) ? result : [];

  const normalized = rows
    .filter((item) => item?.title && item?.event && item?.cover)
    .map((item) => {
      const cover = withImageParams(item.cover, 900);
      const galleryImages = Array.isArray(item.gallery)
        ? item.gallery
            .filter((img) => img?.src)
            .map((img) => ({
              src: withImageParams(img.src, 1200),
              alt: img.alt || item.event,
            }))
        : [];

      return {
        id: item.id,
        category: item.category || "Acontece no CBI",
        title: item.title,
        event: item.event,
        color: VALID_COLORS.has(item.color) ? item.color : "orange",
        excerpt: item.excerpt || "",
        description: item.description || item.excerpt || "",
        cover,
        images:
          galleryImages.length > 0
            ? galleryImages
            : [{ src: cover, alt: item.event }],
      };
    });

  return normalized.length > 0 ? normalized : null;
}

export async function fetchSiteSettings(signal) {
  const result = await querySanity(SITE_SETTINGS_QUERY, signal);
  if (!result) return null;

  return {
    admissionsBadge: result.admissionsBadge?.trim() || null,
    heroCaptionTitle: result.heroCaptionTitle?.trim() || null,
    heroCaptionHighlight: result.heroCaptionHighlight?.trim() || null,
    heroCoverUrl: result.heroCoverUrl
      ? withImageParams(result.heroCoverUrl, 1000)
      : null,
    heroCoverAlt: result.heroCoverAlt?.trim() || null,
  };
}

export async function fetchStructureGallery(signal) {
  const result = await querySanity(STRUCTURE_QUERY, signal);
  const rows = Array.isArray(result) ? result : [];

  const normalized = rows
    .filter((item) => item?.title && item?.src)
    .map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category || "Ambiente escolar",
      description: item.description || "",
      src: withImageParams(item.src, 1000),
      fullSrc: withImageParams(item.src, 1400),
      alt: item.alt || item.title,
    }));

  return normalized.length > 0 ? normalized : null;
}

export async function fetchTestimonials(signal) {
  const result = await querySanity(TESTIMONIALS_QUERY, signal);
  const rows = Array.isArray(result) ? result : [];

  const normalized = rows
    .filter((item) => item?.name && item?.quote)
    .map((item) => ({
      id: item.id,
      name: item.name,
      segment: item.segment || "Família CBI",
      quote: item.quote,
      verified: true,
    }));

  return normalized.length > 0 ? normalized : null;
}
