import {
  IsDateString,
  IsIn,
  IsInt,
  IsString,
  Length,
  Max,
  Matches,
  Min,
} from 'class-validator';
import { BOOKING_ROOMS } from '../bookings.data.js';
import type { BookingRoom } from '../bookings.data.js';

export class CreateBookingDto {
  @IsIn(BOOKING_ROOMS)
  room: BookingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  date: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours: number;
}