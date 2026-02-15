import AsyncStorage from "@react-native-async-storage/async-storage";

export type OwnReview = {
  score: number;
  review?: string;
  createdAt: string;
};

const FAVORITE_KEY = (pageId: string) => `favorite:${pageId}`;
const OWN_REVIEW_KEY = (pageId: string) => `ownReview:${pageId}`;

export async function getFavorite(pageId: string) {
  const value = await AsyncStorage.getItem(FAVORITE_KEY(pageId));
  return value === "true";
}

export async function setFavorite(pageId: string, value: boolean) {
  await AsyncStorage.setItem(FAVORITE_KEY(pageId), String(value));
}

export async function getOwnReview(pageId: string) {
  const value = await AsyncStorage.getItem(OWN_REVIEW_KEY(pageId));
  if (!value) return null;
  return JSON.parse(value);
}

export async function saveOwnReview(pageId: string, review: OwnReview) {
  await AsyncStorage.setItem(OWN_REVIEW_KEY(pageId), JSON.stringify(review));
}

export async function deleteOwnReview(pageId: string) {
  await AsyncStorage.removeItem(OWN_REVIEW_KEY(pageId));
}
