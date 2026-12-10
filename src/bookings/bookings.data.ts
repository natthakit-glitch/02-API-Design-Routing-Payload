export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Anan Srisuk', date: '2026-12-11', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Mali Wong', date: '2026-12-11', startHour: 13, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'Kanya Phrom', date: '2026-12-12', startHour: 10, hours: 3 },
  { id: 4, room: 'R402', bookedBy: 'Anan Srisuk', date: '2026-12-12', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'Niran Jai', date: '2026-12-13', startHour: 8, hours: 1 },
  { id: 6, room: 'R302', bookedBy: 'Suda Chai', date: '2026-12-13', startHour: 11, hours: 4 },
  { id: 7, room: 'R401', bookedBy: 'Mali Wong', date: '2026-12-14', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'Krit Sorn', date: '2026-12-14', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'Pimchanok Dee', date: '2026-12-15', startHour: 16, hours: 1 },
  { id: 10, room: 'R302', bookedBy: 'Niran Jai', date: '2026-12-15', startHour: 10, hours: 2 },
];