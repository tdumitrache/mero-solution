import type { PageProfile } from "@/types/api";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

type ProfileHeaderProps = {
  profile: PageProfile;
  onRatingPress: () => void;
};

export function ProfileHeader({ profile, onRatingPress }: ProfileHeaderProps) {

  return (
    <View className="flex-row items-start justify-between p-4">
      <View className="flex flex-col gap-2 pr-4">
        <Text className="font-sans-bold text-lg text-black">
          {profile.name}
        </Text>
        <View className="flex-row items-center gap-1">
          <Ionicons name="star" size={16} color="#FBBF24" />
          <Text className="font-sans-semibold text-sm text-black">
            {profile.feedback.score.toFixed(2)}
          </Text>
          <Pressable onPress={onRatingPress}>
            <Text className="font-sans text-sm text-blue-600">
              ({profile.feedback.total} evaluări)
            </Text>
          </Pressable>
        </View>
        <Text className="font-sans text-sm text-gray-500">
          {profile.location.address}
          {profile.location.city ? `, ${profile.location.city}` : ""}
        </Text>
      </View>
      <Image
        source={{ uri: profile.profilePhoto.medium }}
        style={{ width: 60, height: 60, borderRadius: 9999 }}
        contentFit="cover"
      />
    </View>
  );
}
