import { Router, Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { BookCreateDto } from '../types/types';

const bookService = new BookService();

export class BooksController {
  router = Router();

  constructor() {
    this.init();
  }

  init() {
    this.router.get('/books', this.getAll);
    this.router.post('/books', this.create);
    this.router.put('/books/:id', this.update);
    this.router.delete('/books/:id', this.remove);
  }

  getAll = async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const perPage = parseInt(req.query.perPage as string) || 10;
    const category = req.query.category as string;
    const books = await bookService.getAll(page, perPage, category);
    res.json(books);
  };

  create = async (req: Request, res: Response) => {
    const dto: BookCreateDto = req.body;
    const book = await bookService.create(dto);
    res.status(201).json(book);
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const bookId = Array.isArray(id) ? id[0] : id;
    const updated = await bookService.update(parseInt(bookId), req.body);
    res.json(updated);
  };

  remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    const bookId = Array.isArray(id) ? id[0] : id;
    await bookService.delete(parseInt(bookId));
    res.status(204).send();
  };
}