

import { Controller, Post, Body, Patch, Param, ParseIntPipe, UseGuards, Req, Get } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
// Import your AuthGuard here (e.g., JwtAuthGuard from your auth module)

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post()
  // @UseGuards(JwtAuthGuard) // Uncomment this to protect the route
  create(@Body() createDto: CreateBorrowRequestDto, @Req() req: any) {
    // Assuming your JWT strategy puts the user object in req.user
    const userId = req.user.id; 
    return this.borrowRequestsService.create(createDto, userId);
  }

  @Get()
    @Roles(Role.ADMIN, Role.LIBRARIAN) 
  // @UseGuards(AdminGuard) // Only admins/librarians should see all requests
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  @Patch(':id/status')
   @Roles(Role.ADMIN, Role.LIBRARIAN)
  // @UseGuards(AdminGuard) // Only admins/librarians can update status
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.updateStatus(id, updateDto);
  }
}
