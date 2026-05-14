import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/UserRepository';
import { UserCreateDto } from '../types/types';

const userRepo = new UserRepository();

export class AuthService {
  async register(dto: UserCreateDto) {
    const existing = await userRepo.findByEmail(dto.email);
    if (existing) throw new Error('Пользователь существует');
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await userRepo.create({ ...dto, password: hashed });
    return this.generateToken(user.id, user.email);
  }

  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) throw new Error('Неверные данные');
    return this.generateToken(user.id, user.email);
  }

  private generateToken(id: number, email: string) {
    return jwt.sign({ id, email }, process.env.JWTSECRET!, { expiresIn: '7d' });
  }
}