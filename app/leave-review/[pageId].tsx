import { StarRatingInput } from "@/components/StarRatingInput";
import { useOwnReview } from "@/hooks/useOwnReview";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function LeaveReviewScreen() {
  const { pageId, score: initialScore, pageName } =
    useLocalSearchParams<{
      pageId: string;
      score: string;
      pageName: string;
    }>();
  const router = useRouter();
  const { ownReview, saveReview } = useOwnReview(pageId);

  const [score, setScore] = useState(
    ownReview?.score ?? (Number(initialScore) || 0),
  );
  const [reviewText, setReviewText] = useState(ownReview?.review ?? "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (score === 0) return;
    setSaving(true);
    await saveReview(score, reviewText.trim() || undefined);
    setSaving(false);
    Alert.alert("Mulțumim!", "Recenzia ta a fost salvată.");
    router.back();
  };

  const today = new Date();
  const dateStr = `${today.getDate()} ${today.toLocaleString("ro-RO", { month: "short" })}. ${today.getFullYear()}`;

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between bg-white px-6 pb-3 pt-16 shadow-drop">
        <View className="w-8" />
        <Text className="font-sans-semibold text-base text-gray-900">
          Descrie experiența ta
        </Text>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#111827" />
        </Pressable>
      </View>

      <View className="flex-1 px-6 pt-6">
        <Text className="font-sans text-center text-sm text-gray-500">
          {dateStr} ({pageName ?? "One Barbershop"})
        </Text>

        <View className="mt-4 items-center">
          <StarRatingInput value={score} onChange={setScore} />
        </View>

        <View className="my-6 h-px bg-gray-200" />

        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
            <Text className="font-sans-semibold text-blue-600">TD</Text>
          </View>
          <Text className="font-sans-semibold text-sm text-gray-900">Theodor Dumitrache</Text>
        </View>

        <Text className="font-heading mt-6 text-2xl text-black">
          Descrie experiența ta
        </Text>
        <Text className="font-sans mt-3 text-black">
          Opinia ta îi ajută la îmbunătățirea calității serviciilor, iar
          viitorii clienți primesc așteptările corecte.
        </Text>

        <TextInput
          className="font-sans mt-4 h-28 rounded-xl border border-gray-300 p-4 text-base text-gray-900"
          placeholder="Ajută-i pe alții oferind detalii despre experiența ta..."
          placeholderTextColor="#9CA3AF"
          multiline
          textAlignVertical="top"
          value={reviewText}
          onChangeText={setReviewText}
        />
      </View>

      <View className="px-6 pb-10">
        <Pressable
          onPress={handleSubmit}
          disabled={score === 0 || saving}
          className={`rounded-full py-4 ${score === 0 ? "bg-gray-300" : "bg-blue-600 active:bg-blue-900"
            }`}
        >
          <Text
            className={`font-sans-semibold text-center text-base ${score === 0 ? "text-gray-500" : "text-white"
              }`}
          >
            {saving ? "Se salvează..." : "Trimite"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
