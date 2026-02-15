import type { PageImage } from "@/types/api";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { FlatList, Pressable, Share, useWindowDimensions, View } from "react-native";

type ImageGalleryProps = {
  images: PageImage[];
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  slug: string;
};

export function ImageGallery({
  images,
  isFavorite,
  onToggleFavorite,
  onBack,
  slug,
}: ImageGalleryProps) {
  const { width } = useWindowDimensions();

  const handleShare = () => {
    Share.share({
      message: `Check out this business on MERO! https://mero.ro/p/${slug}`,
    });
  };

  return (
    <View className="relative h-64">
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.large }}
            style={{ width, height: 256 }}
            contentFit="cover"
          />
        )}
      />
      <Pressable
        onPress={onBack}
        className="absolute left-4 top-12 h-12 w-12 items-center justify-center rounded-full bg-black/60"
      >
        <Ionicons name="arrow-back" size={22} color="white" />
      </Pressable>
      <View className="absolute right-4 top-12 flex-row gap-2">
        <Pressable
          onPress={onToggleFavorite}
          className="h-12 w-12 items-center justify-center rounded-full bg-black/60"
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={22}
            color={isFavorite ? "#EF4444" : "white"}
          />
        </Pressable>
        <Pressable
          onPress={handleShare}
          className="h-12 w-12 items-center justify-center rounded-full bg-black/60"
        >
          <Ionicons name="share-outline" size={22} color="white" />
        </Pressable>
      </View>
    </View>
  );
}
