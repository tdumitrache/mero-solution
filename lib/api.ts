import type { PageProfile, PageReviews } from "@/types/api";

const BASE_URL = "https://mero.ro/api/v2.0";

export async function fetchProfile(slug: string): Promise<PageProfile> {
  const res = await fetch(`${BASE_URL}/business/page/${slug}/profile`);

  if (!res.ok) throw new Error("Failed to fetch profile");

  return res.json();
}

export async function fetchReviews(
  pageId: string,
  limit: number = 5,
  cursor?: string,
): Promise<PageReviews> {
  const params = new URLSearchParams({ limit: String(limit) });

  if (cursor) params.set("page", cursor);

  const res = await fetch(`${BASE_URL}/mp/pages/${pageId}/reviews?${params}`);

  if (!res.ok) throw new Error("Failed to fetch reviews");
  return res.json();
}
