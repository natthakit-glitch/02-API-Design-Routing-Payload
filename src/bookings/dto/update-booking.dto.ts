import {
  IsDateString,
  IsIn,
  IsInt,
  IsString,
  Length,
  Matches,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { BOOKING_ROOMS } from '../bookings.data.js';
import type { BookingRoom } from '../bookings.data.js';

export class UpdateBookingDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsIn(BOOKING_ROOMS)
  room?: BookingRoom;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 80)
  bookedBy?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  date?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(8)
  @Max(18)
  startHour?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(4)
  hours?: number;
}