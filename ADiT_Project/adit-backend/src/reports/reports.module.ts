import { Controller, Get, Module, UseGuards } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { UsersModule } from '../users/users.module';
import { DocumentsModule } from '../documents/documents.module';
import { DownloadsModule } from '../downloads/downloads.module';
import { UsersService } from '../users/users.service';
import { DocumentsService } from '../documents/documents.service';
import { DownloadsService } from '../downloads/downloads.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/roles.guard';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class ReportsController {
  constructor(
    private usersService: UsersService,
    private documentsService: DocumentsService,
    private downloadsService: DownloadsService,
  ) {}

  @Get('overview')
  overview() {
    return {
      totalUsers: this.usersService.count(),
      totalDocuments: this.documentsService.totalCount(),
      totalDownloads: this.downloadsService.total(),
      downloadsPerDay: this.downloadsService.perDay(14),
      mostDownloaded: this.documentsService.mostDownloaded(5),
    };
  }
}

@Module({
  imports: [DatabaseModule, UsersModule, DocumentsModule, DownloadsModule],
  controllers: [ReportsController],
})
export class ReportsModule {}
