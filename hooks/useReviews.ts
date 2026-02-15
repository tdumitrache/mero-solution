import { useQuery } from "@tanstack/react-query";
import { fetchReviews } from "@/lib/api";

export function useReviews(pageId: string | undefined, limit: number = 3) {
  return useQuery({
    queryKey: ["reviews", pageId, limit],
    queryFn: () => fetchReviews(pageId!, limit),
    enabled: !!pageId,
  });
}
