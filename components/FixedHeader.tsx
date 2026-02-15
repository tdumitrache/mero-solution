import { Ionicons } from "@expo/vector-icons";
import { Pressable, Share, Text, View } from "react-native";
import { SectionTabs } from "./SectionTabs";

type FixedHeaderProps = {
  title: string;
  visible: boolean;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  slug: string;
  activeSection: string;
  onPress: (section: string) => void;
};

export function FixedHeader({
  title,
  visible,
  isFavorite,
  onBack,
  onToggleFavorite,
  slug,
  activeSection,
  onPress,
}: FixedHeaderProps) {
  if (!visible) return null;

  const handleShare = () => {
    Share.share({
      message: `Check out this business on MERO! https://mero.ro/p/${slug}`,
    });
  };

  return (
    <View className="absolute left-0 right-0 top-0 z-50 bg-white pb-3 pt-16">
      <View className="flex flex-col gap-2">
        <View className="flex px-6 flex-row items-center justify-between">
          <Pressable onPress={onBack} className="mr-3">
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </Pressable>
          <Text className="font-sans-semibold flex-1 text-center text-base text-gray-900">
            {title}
          </Text>
          <View className="flex-row gap-3">
            <Pressable onPress={onToggleFavorite}>
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={24}
                color={isFavorite ? "#EF4444" : "#111827"}
              />
            </Pressable>
            <Pressable onPress={handleShare}>
              <Ionicons name="share-outline" size={24} color="#111827" />
            </Pressable>
          </View>
        </View>
        <SectionTabs
          activeSection={activeSection}
          onPress={onPress}
        />
      </View>
    </View >
  );
}
