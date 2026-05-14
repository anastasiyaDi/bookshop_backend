import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CategoriesController {
  router = Router();

  constructor() {
    this.init();
  }

  init() {
    this.router.get('/categories', this.getAll);
    this.router.post('/categories', this.create);
    this.router.put('/categories/:id', this.update);
    this.router.delete('/categories/:id', this.remove);
  }

  getAll = async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const perPage = parseInt(req.query.perPage as string) || 10;
    const categories = await prisma.category.findMany({ skip: (page - 1) * perPage, take: perPage });
    res.json(categories);
  };

  create = async (req: Request, res: Response) => {
    const category = await prisma.category.create({ data: req.body });
    res.status(201).json(category);
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const catId = Array.isArray(id) ? id[0] : id;
    const category = await prisma.category.update({ where: { id: parseInt(catId) }, data: req.body });
    res.json(category);
  };

  remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    const catId = Array.isArray(id) ? id[0] : id;
    await prisma.category.delete({ where: { id: parseInt(catId) } });
    res.status(204).send();
  };
}