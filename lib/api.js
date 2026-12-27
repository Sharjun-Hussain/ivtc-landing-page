/**
 * Cached GET for the public CMS API.
 *
 * Returns the parsed JSON, or null when the API answers 404.
 * Any other failure throws at runtime, so Next.js keeps serving the last good
 * cached page instead of caching an empty one. During `next build` it returns
 * null, so an API outage cannot break a deployment.
 */
export async function fetchPublic(path, revalidate = 3600) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

  try {
    if (!baseUrl) throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined");

    const res = await fetch(`${baseUrl}/public/${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`API returned ${res.status} for ${path}`);
    return await res.json();
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error(`Error fetching ${path}:`, error);
    return null;
  }
}
