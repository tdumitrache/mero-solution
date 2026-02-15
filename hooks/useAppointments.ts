import { useQuery } from "@tanstack/react-query";
import type { Appointment } from "@/types/appointments";

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: "1",
    title: "Tuns + spălat",
    date: "Du. 8 dec. - 13:30",
    status: "CONFIRMAT",
  },
  {
    id: "2",
    title: "Tuns VIP",
    date: "Sâ. 7 iun. - 09:30",
    status: "FINALIZAT",
  },
  {
    id: "3",
    title: "Barbă + contur",
    date: "Vi. 22 nov. - 16:00",
    status: "FINALIZAT",
  },
];

function simulateFetch(): Promise<Appointment[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_APPOINTMENTS), 500);
  });
}

export function useAppointments() {
  return useQuery({
    queryKey: ["appointments"],
    queryFn: simulateFetch,
  });
}
