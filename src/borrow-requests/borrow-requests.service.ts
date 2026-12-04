import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // Adjust path if your Prisma service is elsewhere
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // 1. Create a request
  async create(createBorrowRequestDto: CreateBorrowRequestDto, userId: number) {
    const { bookId } = createBorrowRequestDto;

    // Check if book exists
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException('Book not found');

    // Set due date to 14 days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    return this.prisma.borrowRequest.create({
      data: {
        bookId,
        userId,
        dueDate,
        status: 'PENDING',
      },
    });
  }

  // 2. Update status (Librarian action)
  async updateStatus(id: number, updateDto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) throw new NotFoundException('Request not found');

    let finalFine = updateDto.fineAmount || 0;
    let returnDate = request.returnDate;

    // If marking as RETURNED, calculate the fine automatically
    if (updateDto.status === 'RETURNED') {
      returnDate = new Date();
      const ratePerDay = 5; // You can make this configurable later
      finalFine = calculateFine(request.dueDate, returnDate, ratePerDay);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: updateDto.status,
        returnDate,
        fineAmount: finalFine,
      },
    });
  }

  // 3. Get all requests (Librarian action)
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: true }, // Include book and user details
    });
  }
}
