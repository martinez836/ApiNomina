import express from 'express';
import 'dotenv/config';
import cors from 'cors';

import empleado from './src/modules/empleados/empleado.routes.js';

const app = express();
app.use(express.json());

app.use(cors());
app.use('/empleado',empleado);

app.listen(process.env.PORT, ()=>{
    console.log(`API en el puerto: ${process.env.PORT}`)
})