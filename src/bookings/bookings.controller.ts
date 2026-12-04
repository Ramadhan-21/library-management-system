import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // Uncomment if you have this

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  // @UseGuards(JwtAuthGuard) 
  create(@Body() createBookingDto: CreateBookingDto, @Req() req: any) {
    // Assuming your JWT strategy puts the user object in req.user
    const userId = req.user.id; 
    return this.bookingsService.create(createBookingDto, userId);
  }
}