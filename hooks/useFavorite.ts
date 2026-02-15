import { useState, useEffect } from "react";
import { getFavorite, setFavorite } from "@/lib/storage";

export function useFavorite(pageId: string | undefined) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!pageId) return;
    getFavorite(pageId).then(setIsFavorite);
  }, [pageId]);

  const toggleFavorite = async () => {
    if (!pageId) return;
    const newValue = !isFavorite;
    setIsFavorite(newValue);
    await setFavorite(pageId, newValue);
  };

  return { isFavorite, toggleFavorite };
}
