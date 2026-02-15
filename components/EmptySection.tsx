import { View, Text } from "react-native";

type EmptySectionProps = {
  title: string;
};

export function EmptySection({ title }: EmptySectionProps) {
  return (
    <View className="min-h-[120px] px-4 py-6">
      <Text className="font-heading text-xl text-gray-900">{title}</Text>
    </View>
  );
}
