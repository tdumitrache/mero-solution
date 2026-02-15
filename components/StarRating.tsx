import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type StarRatingProps = {
  score: number;
  maxStars?: number;
  size?: number;
  showLabel?: boolean;
};

export function StarRating({
  score,
  maxStars = 5,
  size = 14,
  showLabel = false,
}: StarRatingProps) {
  const fullStars = Math.floor(score);
  const hasHalf = score - fullStars >= 0.5;

  return (
    <View className="flex-row items-center gap-0.5">
      {Array.from({ length: maxStars }, (_, i) => {
        if (i < fullStars) {
          return (
            <Ionicons key={i} name="star" size={size} color="#FBBF24" />
          );
        }
        if (i === fullStars && hasHalf) {
          return (
            <Ionicons key={i} name="star-half" size={size} color="#FBBF24" />
          );
        }
        return (
          <Ionicons key={i} name="star-outline" size={size} color="#FBBF24" />
        );
      })}
      {showLabel && (
        <Text className="font-sans ml-1 text-sm text-gray-600">
          {score} din {maxStars}
        </Text>
      )}
    </View>
  );
}
