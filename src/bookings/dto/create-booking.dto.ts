// src/bookings/dto/create-booking.dto.ts
import { IsInt, IsDateString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsDateString() // Ensures it's a valid ISO date string (e.g., "2024-05-10T10:00:00Z")
  startTime: string;

  @IsDateString()
  endTime: string;
}