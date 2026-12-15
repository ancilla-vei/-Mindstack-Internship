import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';
import { Book } from './entities/book.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([Book]),
        AuthModule
    ],
    controllers: [BooksController],
    providers: [BooksService, JwtAuthGuard]
})
export class BooksModule {}