import { useState } from "react";
import { useFocusEffect } from "expo-router";
import {
  getOwnReview,
  saveOwnReview as persistReview,
  deleteOwnReview as removeReview,
  type OwnReview,
} from "@/lib/storage";

export function useOwnReview(pageId: string | undefined) {
  const [ownReview, setOwnReview] = useState<OwnReview | null>(null);

  useFocusEffect(() => {
    if (!pageId) return;
    getOwnReview(pageId).then(setOwnReview);
  });

  const saveReview = async (score: number, review?: string) => {
    if (!pageId) return;
    const data: OwnReview = {
      score,
      review,
      createdAt: new Date().toISOString(),
    };
    await persistReview(pageId, data);
    setOwnReview(data);
  };

  const deleteReview = async () => {
    if (!pageId) return;
    await removeReview(pageId);
    setOwnReview(null);
  };

  return { ownReview, saveReview, deleteReview };
}
