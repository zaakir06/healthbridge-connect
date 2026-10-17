/**
 * SAMPLE DATA — for visual previews only. Not real records.
 * Replace with API calls from src/lib/api.ts when connecting your backend.
 */
export type AppointmentStatus = "upcoming" | "completed" | "cancelled" | "pending";

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: number;
  location: string;
  hospital: string;
  languages: string[];
  about: string;
  initials: string;
  available: boolean;
}

export const specialties = [
  { name: "Cardiology", count: 42, icon: "HeartPulse" },
  { name: "Dermatology", count: 31, icon: "Sparkles" },
  { name: "Pediatrics", count: 38, icon: "Baby" },
  { name: "Neurology", count: 22, icon: "Brain" },
  { name: "Orthopedics", count: 27, icon: "Bone" },
  { name: "Dentistry", count: 45, icon: "Smile" },
  { name: "Ophthalmology", count: 19, icon: "Eye" },
  { name: "General", count: 64, icon: "Stethoscope" },
] as const;

export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Sarah Mitchell", specialty: "Cardiology", experience: 14, rating: 4.9, reviews: 312, fee: 120, location: "Downtown", hospital: "City Heart Institute", languages: ["English", "Spanish"], about: "Board-certified cardiologist focused on preventive care and heart rhythm disorders.", initials: "SM", available: true },
  { id: "d2", name: "Dr. Arjun Mehta", specialty: "Dermatology", experience: 9, rating: 4.8, reviews: 198, fee: 90, location: "Westside", hospital: "SkinCare Clinic", languages: ["English", "Hindi"], about: "Specialist in medical and cosmetic dermatology, acne and eczema treatment.", initials: "AM", available: true },
  { id: "d3", name: "Dr. Emily Chen", specialty: "Pediatrics", experience: 11, rating: 4.9, reviews: 276, fee: 80, location: "Northgate", hospital: "Little Steps Children's Center", languages: ["English", "Mandarin"], about: "Caring pediatrician supporting families from newborn to adolescence.", initials: "EC", available: false },
  { id: "d4", name: "Dr. James Okafor", specialty: "Neurology", experience: 17, rating: 4.7, reviews: 154, fee: 150, location: "Midtown", hospital: "NeuroCare Center", languages: ["English", "French"], about: "Neurologist treating migraines, epilepsy, and movement disorders.", initials: "JO", available: true },
  { id: "d5", name: "Dr. Laura Rossi", specialty: "Orthopedics", experience: 12, rating: 4.8, reviews: 221, fee: 110, location: "Eastpark", hospital: "Motion Ortho Clinic", languages: ["English", "Italian"], about: "Sports injuries, joint pain and minimally invasive procedures.", initials: "LR", available: true },
  { id: "d6", name: "Dr. Omar Haddad", specialty: "Dentistry", experience: 8, rating: 4.6, reviews: 143, fee: 70, location: "Downtown", hospital: "BrightSmile Dental", languages: ["English", "Arabic"], about: "Family dentistry with a gentle, anxiety-free approach.", initials: "OH", available: true },
];

export const timeSlots = {
  Morning: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
  Afternoon: ["13:00", "13:30", "14:00", "14:30", "15:00"],
  Evening: ["17:00", "17:30", "18:00", "18:30"],
};
export const bookedSlots = ["09:30", "11:00", "14:00", "17:30"];

export interface Appointment {
  id: string;
  doctorId: string;
  doctor: string;
  specialty: string;
  patient: string;
  patientAge: number;
  date: string;
  time: string;
  type: "In-person" | "Video";
  status: AppointmentStatus;
  fee: number;
  reason: string;
}

export const appointments: Appointment[] = [
  { id: "A-1024", doctorId: "d1", doctor: "Dr. Sarah Mitchell", specialty: "Cardiology", patient: "Michael Brown", patientAge: 46, date: "Oct 20, 2026", time: "10:00", type: "In-person", status: "upcoming", fee: 120, reason: "Chest tightness after exercise" },
  { id: "A-1025", doctorId: "d2", doctor: "Dr. Arjun Mehta", specialty: "Dermatology", patient: "Michael Brown", patientAge: 46, date: "Oct 24, 2026", time: "14:30", type: "Video", status: "upcoming", fee: 90, reason: "Persistent rash on forearm" },
  { id: "A-1019", doctorId: "d5", doctor: "Dr. Laura Rossi", specialty: "Orthopedics", patient: "Priya Nair", patientAge: 32, date: "Oct 10, 2026", time: "11:30", type: "In-person", status: "completed", fee: 110, reason: "Knee pain while running" },
  { id: "A-1012", doctorId: "d1", doctor: "Dr. Sarah Mitchell", specialty: "Cardiology", patient: "David Kim", patientAge: 58, date: "Sep 28, 2026", time: "09:00", type: "In-person", status: "completed", fee: 120, reason: "Blood pressure follow-up" },
  { id: "A-1008", doctorId: "d6", doctor: "Dr. Omar Haddad", specialty: "Dentistry", patient: "Anna Lopez", patientAge: 27, date: "Sep 15, 2026", time: "17:00", type: "In-person", status: "cancelled", fee: 70, reason: "Routine cleaning" },
  { id: "A-1027", doctorId: "d1", doctor: "Dr. Sarah Mitchell", specialty: "Cardiology", patient: "Grace Liu", patientAge: 39, date: "Oct 21, 2026", time: "13:30", type: "Video", status: "pending", fee: 120, reason: "Palpitations at night" },
];

export const prescriptions = [
  { id: "RX-301", doctor: "Dr. Laura Rossi", patient: "Priya Nair", date: "Oct 10, 2026", diagnosis: "Patellar tendinitis", medicines: [{ name: "Ibuprofen 400mg", dosage: "1 tablet", frequency: "Twice daily", duration: "7 days" }, { name: "Diclofenac gel", dosage: "Apply thin layer", frequency: "3x daily", duration: "10 days" }], notes: "Rest, ice after activity. Physiotherapy recommended." },
  { id: "RX-288", doctor: "Dr. Sarah Mitchell", patient: "David Kim", date: "Sep 28, 2026", diagnosis: "Stage 1 hypertension", medicines: [{ name: "Amlodipine 5mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days" }], notes: "Reduce sodium intake. Recheck in 4 weeks." },
];

export const notifications = [
  { id: "n1", title: "Appointment confirmed", body: "Your visit with Dr. Sarah Mitchell on Oct 20 at 10:00 is confirmed.", time: "2h ago", read: false, kind: "success" as const },
  { id: "n2", title: "New prescription available", body: "Dr. Laura Rossi added a prescription to your record.", time: "1d ago", read: false, kind: "info" as const },
  { id: "n3", title: "Reminder", body: "Video consultation with Dr. Arjun Mehta in 3 days.", time: "2d ago", read: true, kind: "info" as const },
  { id: "n4", title: "Appointment cancelled", body: "Your dentistry appointment on Sep 15 was cancelled.", time: "1mo ago", read: true, kind: "warning" as const },
];

export const approvalRequests = [
  { id: "r1", name: "Dr. Nina Patel", specialty: "Endocrinology", experience: 10, license: "MD-882134", submitted: "Oct 15, 2026", initials: "NP" },
  { id: "r2", name: "Dr. Carlos Vega", specialty: "Psychiatry", experience: 7, license: "MD-771209", submitted: "Oct 14, 2026", initials: "CV" },
  { id: "r3", name: "Dr. Hana Sato", specialty: "Gastroenterology", experience: 13, license: "MD-659002", submitted: "Oct 12, 2026", initials: "HS" },
];

export const users = [
  { id: "u1", name: "Michael Brown", email: "michael.b@example.com", role: "Patient", status: "Active", joined: "Mar 2025" },
  { id: "u2", name: "Dr. Sarah Mitchell", email: "s.mitchell@example.com", role: "Doctor", status: "Active", joined: "Jan 2024" },
  { id: "u3", name: "Priya Nair", email: "priya.n@example.com", role: "Patient", status: "Active", joined: "Jun 2025" },
  { id: "u4", name: "Dr. Omar Haddad", email: "o.haddad@example.com", role: "Doctor", status: "Suspended", joined: "Aug 2024" },
  { id: "u5", name: "Anna Lopez", email: "anna.l@example.com", role: "Patient", status: "Active", joined: "Sep 2025" },
  { id: "u6", name: "Admin Team", email: "admin@example.com", role: "Admin", status: "Active", joined: "Jan 2024" },
];

export const weeklyBookings = [
  { day: "Mon", value: 42 }, { day: "Tue", value: 58 }, { day: "Wed", value: 51 },
  { day: "Thu", value: 67 }, { day: "Fri", value: 73 }, { day: "Sat", value: 38 }, { day: "Sun", value: 22 },
];
