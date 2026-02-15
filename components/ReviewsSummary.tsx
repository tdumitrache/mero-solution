import { Text, View } from "react-native";

type ReviewsSummaryProps = {
  score: number;
  total: number;
};

export function ReviewsSummary({ score, total }: ReviewsSummaryProps) {
  return (
    <View className="px-4 py-4">
      <Text className="font-heading text-2xl text-black">
        Recenzii și evaluări
      </Text>
      <Text className="font-heading mt-4 text-5xl text-black leading-[1.2]">
        {score.toFixed(1)}
      </Text>
      <Text className="font-sans mt-2 text-sm text-gray-500">
        {total} evaluări
      </Text>
    </View>
  );
}
