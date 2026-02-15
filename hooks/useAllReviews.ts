import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchReviews } from "@/lib/api";

export function useAllReviews(pageId: string) {
  return useInfiniteQuery({
    queryKey: ["reviews", pageId, "all"],
    queryFn: ({ pageParam }) => fetchReviews(pageId, 5, pageParam),
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
    initialPageParam: undefined as string | undefined,
  });
}
