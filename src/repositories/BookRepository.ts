import { PrismaClient, Book } from '@prisma/client';
import { BookCreateDto } from '../types/types';

const prisma = new PrismaClient();

export class BookRepository {
  async create(data: BookCreateDto): Promise<Book> {
    const { title, year, price, currencyId, authorIds, categoryIds } = data;
    return prisma.book.create({
      data: {
        title,
        year,
        price: String(price),
        currencyId,
        authors: { create: authorIds.map(id => ({ authorId: id })) },
        categories: { create: categoryIds.map(id => ({ categoryId: id })) }
      }
    });
  }

  async findAll(page: number, perPage: number, category?: string) {
    const skip = (page - 1) * perPage;
    const where = category ? { categories: { some: { category: { name: category } } } } : {};
    return prisma.book.findMany({ skip, take: perPage, where, include: { categories: true, authors: true } });
  }

  async findById(id: number): Promise<Book | null> {
    return prisma.book.findUnique({ where: { id } });
  }

  async update(id: number, data: Partial<BookCreateDto>): Promise<Book> {
    const updateData: any = { ...data };
    if (updateData.price !== undefined) {
      updateData.price = String(updateData.price);
    }
    return prisma.book.update({ where: { id }, data: updateData });
  }

  async delete(id: number): Promise<void> {
    await prisma.book.delete({ where: { id } });
  }
}