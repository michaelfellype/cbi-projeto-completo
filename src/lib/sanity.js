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

export function isSanityConfigured() {
  return Boolean(PROJECT_ID);
}

function withImageParams(url, width) {
  if (!url) return "";
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}w=${width}&auto=format&q=82`;
}

export async function fetchSanityNews(signal) {
  if (!PROJECT_ID) return null;

  const endpoint =
    `https://${PROJECT_ID}.api.cdn.sanity.io/v${API_VERSION}/data/query/${encodeURIComponent(DATASET)}` +
    `?query=${encodeURIComponent(NEWS_QUERY)}`;

  const response = await fetch(endpoint, { signal });
  if (!response.ok) {
    throw new Error(`Sanity request failed: ${response.status}`);
  }

  const payload = await response.json();
  const rows = Array.isArray(payload?.result) ? payload.result : [];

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
