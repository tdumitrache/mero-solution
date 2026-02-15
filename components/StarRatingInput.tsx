import { View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type StarRatingInputProps = {
  value: number;
  onChange: (score: number) => void;
  size?: number;
};

export function StarRatingInput({
  value,
  onChange,
  size = 36,
}: StarRatingInputProps) {
  return (
    <View className="flex-row gap-2">
      {Array.from({ length: 5 }, (_, i) => (
        <Pressable key={i} onPress={() => onChange(i + 1)}>
          <Ionicons
            name={i < value ? "star" : "star-outline"}
            size={size}
            color="#FBBF24"
          />
        </Pressable>
      ))}
    </View>
  );
}
