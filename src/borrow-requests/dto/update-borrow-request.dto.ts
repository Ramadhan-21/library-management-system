import { IsEnum, IsOptional, IsNumber, IsNotEmpty } from 'class-validator';
import { BorrowStatus } from '@prisma/client';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  @IsNotEmpty()
  status: BorrowStatus;

  @IsNumber()
  @IsOptional()
  fineAmount?: number; // The librarian might send the calculated fine
}