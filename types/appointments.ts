export type AppointmentStatus = "CONFIRMAT" | "FINALIZAT" | "ANULAT";

export type Appointment = {
  id: string;
  title: string;
  date: string;
  status: AppointmentStatus;
};
