import { BookRepository } from '../repositories/BookRepository';
import { BookCreateDto } from '../types/types';

const bookRepo = new BookRepository();

export class BookService {
  async create(dto: BookCreateDto) {
    return bookRepo.create(dto);
  }

  async getAll(page: number, perPage: number, category?: string) {
    return bookRepo.findAll(page, perPage, category);
  }

  async update(id: number, data: Partial<BookCreateDto>) {
    return bookRepo.update(id, data);
  }

  async delete(id: number) {
    return bookRepo.delete(id);
  }
}