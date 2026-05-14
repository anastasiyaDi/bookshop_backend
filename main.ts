import app from './src/App';

const PORT = process.env.APP_PORT || 5000;

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});