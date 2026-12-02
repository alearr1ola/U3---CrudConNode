import dotenv from 'dotenv';
import app from './app.js';

dotenv.config({ path: './src/.env' });

app.listen(process.env.PORT, () => {
  console.log(`El servidor está corriendo en el puerto ${process.env.PORT}`);
});