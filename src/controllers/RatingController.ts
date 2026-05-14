import { Router, Request, Response } from 'express';
import { injectable } from 'inversify';
import * as jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@injectable()
export class RatingController {
  private _router: Router;

  constructor() {
    this._router = Router();
    this.initRoutes();
  }

  private initRoutes() {
    this._router.post('/rating', this.addRating);
  }

  private addRating = async (req: Request, res: Response) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Требуется авторизация' });

    try {
      const decoded = jwt.verify(token, process.env.JWTSECRET!) as any;
      const { bookId, value } = req.body;

      await prisma.rating.create({ data: { userId: decoded.id, bookId, value } });
      res.status(201).json({ message: 'Рейтинг добавлен' });
    } catch (err) {
      res.status(401).json({ error: 'Невалидный токен' });
    }
  };

  get router() {
    return this._router;
  }
}