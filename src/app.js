// importar todas las librerias para nuestro proyecto
import express from 'express';
import cors from 'cors';

// importar los routers
import TareasRouter from "./service/TareasService.js";

// crear una instancia de express
const app = express();

// Configurar cors para permitir solicitudes desde cualquier origen
app.use(cors());
// Configura express para que pueda recibir datos en formato json
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hola mundo desde mi servidor con express');
});

// configurar el router de tareas
app.use("/tareas", TareasRouter);

export default app;