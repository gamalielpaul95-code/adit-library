import { Body, Controller, Delete, Get, Param, ParseIntPipe, Put, Req, UseGuards } from '@nestjs/common';
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/roles.guard';
import { DatabaseModule } from '../database/database.module';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@Req() req: any) {
    const user = this.usersService.findById(req.user.userId)!;
    return this.usersService.toPublic(user);
  }

  @UseGuards(JwtAuthGuard)
  @Put('me')
  updateMe(@Req() req: any, @Body() body: { name?: string; avatarUrl?: string }) {
    const updated = this.usersService.updateProfile(req.user.userId, body);
    return this.usersService.toPublic(updated);
  }

  // Admin: list all users
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  listAll() {
    return this.usersService.list().map(u => this.usersService.toPublic(u));
  }

  // Admin: change user role
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':id/role')
  setRole(@Param('id', ParseIntPipe) id: number, @Body() body: { roleId: number }) {
    const updated = this.usersService.setRole(id, body.roleId);
    return this.usersService.toPublic(updated);
  }

  // Admin: delete user
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    if (id === req.user.userId) return { success: false, message: 'Huwezi kujifuta mwenyewe.' };
    return this.usersService.deleteUser(id);
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
