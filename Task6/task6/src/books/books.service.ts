import {
    Injectable,
    NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Book } from './entities/book.entity.js';
import { CreateBookDto } from './dto/create.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {

    constructor(
        @InjectRepository(Book)
        private bookRepository: Repository<Book>
    ) {}

    async findAll(page = 1, limit = 5) {

        const [books, total] = await this.bookRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: { id: 'ASC' }
        });

        return {
            data: books,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    async create(createBookDto: CreateBookDto) {
        const book = this.bookRepository.create(createBookDto);
        return this.bookRepository.save(book);
    }

    async findOne(id: number) {

        const book = await this.bookRepository.findOne({
            where: { id }
        });

        if (!book) {
            throw new NotFoundException('Book not found');
        }

        return book;
    }

    async update(id: number, updateBookDto: UpdateBookDto) {

        const book = await this.findOne(id);

        Object.assign(book, updateBookDto);

        return this.bookRepository.save(book);
    }

    async remove(id: number) {

        const book = await this.findOne(id);

        await this.bookRepository.remove(book);

        return {
            message: 'Book deleted successfully'
        };
    }
}