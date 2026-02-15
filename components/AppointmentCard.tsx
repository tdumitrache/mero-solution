import type { Appointment, AppointmentStatus } from "@/types/appointments";
import { Text, View } from "react-native";

const STATUS_STYLES: Record<AppointmentStatus, { bg: string; text: string }> = {
  CONFIRMAT: { bg: "bg-green-200", text: "text-green-700" },
  FINALIZAT: { bg: "bg-gray-100", text: "text-gray-700" },
  ANULAT: { bg: "bg-red-100", text: "text-red-700" },
};

type AppointmentCardProps = {
  appointment: Appointment;
};

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const style = STATUS_STYLES[appointment.status];

  return (
    <View className="mr-3 w-48 rounded-xl bg-white p-2"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 8,
      }}>
      <View
        className={`self-start rounded-lg px-2.5 py-1 ${style.bg}`}
      >
        <Text className={`font-sans-semibold box-shadow-drop text-xs ${style.text}`}>
          {appointment.status}
        </Text>
      </View>
      <Text className="font-sans-semibold mt-2 text-base text-gray-900">
        {appointment.title}
      </Text>
      <Text className="font-sans mt-0.5 text-sm text-gray-500">
        {appointment.date}
      </Text>
    </View>
  );
}
