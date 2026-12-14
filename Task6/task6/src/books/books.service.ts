import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {

    private books = [
        {
            id: 1,
            title: 'Atomic Habits',
            author: 'James Clear',
            price: 450
        },
        {
            id: 2,
            title: 'Rich Dad Poor Dad',
            author: 'Robert Kiyosaki',
            price: 350
        }
    ];

    private nextId = 3;

    findAll() {
        return this.books;
    }

    create(createBookDto: CreateBookDto) {
        const newBook = {
            id: this.nextId++,
            ...createBookDto
        };

        this.books.push(newBook);

        return newBook;
    }

    findOne(id: number) {
        const book = this.books.find(book => book.id === id);

        if (!book) {
            throw new NotFoundException('Book not found');
        }

        return book;
    }

    update(id: number, updateBookDto: UpdateBookDto) {
        const book = this.findOne(id);

        Object.assign(book, updateBookDto);

        return book;
    }

    remove(id: number) {
        const book = this.findOne(id);

        this.books = this.books.filter(book => book.id !== id);

        return {
            message: 'Book deleted successfully',
            deletedBook: book
        };
    }
}