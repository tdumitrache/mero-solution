import type { PublicFeedbackDetails } from "@/types/api";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { StarRating } from "./StarRating";

type ReviewCardProps = {
  review: PublicFeedbackDetails;
  headerLabel?: string;
  onMenuPress?: () => void;
};

function getInitials(review: PublicFeedbackDetails): string {
  if (review.isAnonymous) return "A";
  const first = review.user.firstname?.[0] ?? "";
  const last = review.user.lastname?.[0] ?? "";
  return (first + last).toUpperCase() || "?";
}

function getDisplayName(review: PublicFeedbackDetails): string {
  if (review.isAnonymous) return "Anonim";
  const parts = [review.user.firstname, review.user.lastname].filter(Boolean);
  return parts.join(" ") || "Anonim";
}

export function ReviewCard({ review, headerLabel, onMenuPress }: ReviewCardProps) {
  const initials = getInitials(review);
  const name = getDisplayName(review);
  const hasPhoto =
    !review.isAnonymous && review.user.profilePhoto?.small;

  return (
    <View className="rounded-2xl bg-white p-4 shadow-drop">
      {headerLabel && (
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="font-heading text-lg text-gray-900">{headerLabel}</Text>
          {onMenuPress && (
            <Pressable onPress={onMenuPress} className="p-1">
              <Ionicons name="ellipsis-horizontal" size={20} color="#4338CA" />
            </Pressable>
          )}
        </View>
      )}
      <View className="flex-row gap-3">
        {hasPhoto ? (
          <Image
            source={{ uri: review.user.profilePhoto!.small }}
            className="h-10 w-10 rounded-full"
          />
        ) : (
          <View className="h-10 w-10 items-center justify-center rounded-full bg-gray-200">
            <Text className="font-sans-semibold text-sm text-gray-600">
              {initials}
            </Text>
          </View>
        )}
        <View className="flex-1 flex-col gap-1">
          <Text className="font-sans-semibold text-sm text-black">{name}</Text>
          <StarRating score={review.feedback.score} showLabel />
          {review.feedback.review ? (
            <Text className="font-sans text-sm text-gray-600">
              {review.feedback.review}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}
