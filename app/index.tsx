import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-gray-900 px-6">
      <View className="items-center">
        <View className="mb-6 h-20 w-20 items-center justify-center rounded-2xl bg-blue-600">
          <Ionicons name="cut-outline" size={40} color="white" />
        </View>
        <Text className="font-sans-bold text-3xl text-white">MERO</Text>
        <Text className="font-sans mt-2 text-center text-base text-gray-400">
          Programări la saloane de înfrumusețare
        </Text>
      </View>

      <Pressable
        onPress={() => router.push("/profile/one-barbershop")}
        className="mt-12 w-full rounded-2xl bg-blue-600 px-6 py-4 active:bg-blue-700"
      >
        <Text className="font-sans-semibold text-center text-lg text-white">
          Vezi profil
        </Text>
      </Pressable>
    </View>
  );
}
