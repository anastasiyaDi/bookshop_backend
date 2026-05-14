import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { AuthController } from './controllers/AuthController';
import { BooksController } from './controllers/BooksController';
import { CategoriesController } from './controllers/CategoriesController';
import { RatingController } from './controllers/RatingController';

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Контроллеры
const authController = new AuthController();
const booksController = new BooksController();
const categoriesController = new CategoriesController();
const ratingController = new RatingController();

app.use('/', authController.router);
app.use('/', booksController.router);
app.use('/', categoriesController.router);
app.use('/', ratingController.router);

export default app;