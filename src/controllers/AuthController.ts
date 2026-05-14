import { Router, Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { UserCreateDto } from '../types/types';
import { UserRepository } from '../repositories/UserRepository';

const authService = new AuthService();
const userRepo = new UserRepository();

export class AuthController {
  router = Router();

  constructor() {
    this.init();
  }

  init() {
    this.router.post('/user/register', this.register);
    this.router.post('/user/login', this.login);
    this.router.put('/user/:id', this.update);
    this.router.delete('/user/:id', this.remove);
  }

  register = async (req: Request, res: Response) => {
    try {
      const dto: UserCreateDto = req.body;
      const token = await authService.register(dto);
      res.status(201).json({ token });
    } catch (e) {
      res.status(400).json({ message: (e as Error).message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const token = await authService.login(email, password);
      res.json({ token });
    } catch (e) {
      res.status(401).json({ message: (e as Error).message });
    }
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = Array.isArray(id) ? id[0] : id;
    const user = await userRepo.update(parseInt(userId), req.body);
    res.json(user);
  };

  remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = Array.isArray(id) ? id[0] : id;
    await userRepo.delete(parseInt(userId));
    res.status(204).send();
  };
}