import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "@/lib/api";

export function useProfile(slug: string) {
  return useQuery({
    queryKey: ["profile", slug],
    queryFn: () => fetchProfile(slug),
  });
}
