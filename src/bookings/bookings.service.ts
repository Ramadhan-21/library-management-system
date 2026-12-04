// src/bookings/bookings.service.ts
import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(createBookingDto: CreateBookingDto, userId: number) {
    const { spaceId, startTime, endTime } = createBookingDto;

    const start = new Date(startTime);
    const end = new Date(endTime);

    // 1. Basic validation: End time must be after start time
    if (end <= start) {
      throw new ConflictException('End time must be after start time');
    }

    // 2. Check if the space exists
    const space = await this.prisma.space.findUnique({ where: { id: spaceId } });
    if (!space) {
      throw new NotFoundException('Space not found');
    }

    // 3. THE CONFLICT CHECK
    // Find a booking for the same space where:
    // (Requested Start is before Existing End) AND (Requested End is after Existing Start)
    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: spaceId,
        status: 'CONFIRMED', // Only check against active bookings
        AND: [
          { startTime: { lt: end } },   // Existing starts before requested ends
          { endTime: { gt: start } },   // Existing ends after requested starts
        ],
      },
    });

    if (existingBooking) {
      throw new ConflictException('This space is already booked for the selected time slot');
    }

    // 4. If no conflict, create the booking
    return this.prisma.booking.create({
      data: {
        spaceId,
        userId,
        startTime: start,
        endTime: end,
        status: 'CONFIRMED',
      },
    });
  }
}