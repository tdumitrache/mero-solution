import { useAppointments } from "@/hooks/useAppointments";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { AppointmentCard } from "./AppointmentCard";

export function AppointmentsSection() {
  const { data: appointments, isLoading } = useAppointments();

  return (
    <View className="py-2 px-4 mb-4">
      <Text className="font-heading text-lg text-black">
        Ultimele programări
      </Text>
      {isLoading ? (
        <ActivityIndicator className="my-6" />
      ) : (
        <FlatList
          data={appointments}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="mt-3 py-2"
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <AppointmentCard appointment={item} />}
        />
      )}
    </View>
  );
}
