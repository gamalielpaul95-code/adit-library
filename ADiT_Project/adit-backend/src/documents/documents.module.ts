import {
  Body, Controller, Delete, Get, Module, Param, ParseIntPipe, Post, Put, Query, Req, UseGuards,
  UseInterceptors, UploadedFile, BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto, UpdateDocumentDto, QueryDocumentsDto } from './dto/document.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/roles.guard';
import { DatabaseModule } from '../database/database.module';

const PDF_DIR = './uploads/documents';
const COVER_DIR = './uploads/covers';
[PDF_DIR, COVER_DIR].forEach((dir) => {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
});

@Controller('documents')
export class DocumentsController {
  constructor(private documentsService: DocumentsService) {}

  // Public: browse & search (Guest + Registered User)
  @Get()
  search(@Query() query: QueryDocumentsDto) {
    return this.documentsService.search(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.documentsService.findOne(id);
  }

  // Registered users: trigger a download (increments counter + logs history)
  @UseGuards(JwtAuthGuard)
  @Post(':id/download')
  download(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.documentsService.registerDownload(id, req.user.userId);
  }

  // Librarian / Admin only: manage documents
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('librarian', 'admin')
  @Post()
  create(@Body() dto: CreateDocumentDto, @Req() req: any) {
    return this.documentsService.create(dto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('librarian', 'admin')
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDocumentDto) {
    return this.documentsService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('librarian', 'admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.documentsService.remove(id);
  }

  // Librarian / Admin only: upload the actual PDF file for a document
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('librarian', 'admin')
  @Post(':id/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: PDF_DIR,
        filename: (req, file, cb) => {
          const id = req.params.id;
          const ext = extname(file.originalname) || '.pdf';
          cb(null, `doc-${id}-${Date.now()}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'application/pdf') {
          return cb(new BadRequestException('Faili lazima liwe la PDF.'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
    }),
  )
  uploadFile(@Param('id', ParseIntPipe) id: number, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Hakuna faili lililotumwa.');
    return this.documentsService.setFilePath(id, `/uploads/documents/${file.filename}`);
  }

  // Librarian / Admin only: upload a cover image for a document
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('librarian', 'admin')
  @Post(':id/cover')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: COVER_DIR,
        filename: (req, file, cb) => {
          const id = req.params.id;
          const ext = extname(file.originalname) || '.jpg';
          cb(null, `cover-${id}-${Date.now()}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(new BadRequestException('Faili lazima liwe picha.'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    }),
  )
  uploadCover(@Param('id', ParseIntPipe) id: number, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Hakuna picha lililotumwa.');
    return this.documentsService.setCoverPath(id, `/uploads/covers/${file.filename}`);
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [DocumentsController],
  providers: [DocumentsService],
  exports: [DocumentsService],
})
export class DocumentsModule {}
