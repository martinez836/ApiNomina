import express from 'express';
import {
    obtenerEmpleados,
    obtenerEmpleadosPorNombre,
    crearEmpleado,
    actualizarEmpleado,
    eliminarEmpleado
} from './empleado.controller.js';

const router = express.Router();

router.get('/traerEmpleados',obtenerEmpleados);
router.get('/traerEmpleadoNombre/:nombre',obtenerEmpleadosPorNombre);
router.post('/crearEmpleado',crearEmpleado);
router.put('/actualizarEmpleado/:codigo',actualizarEmpleado);
router.delete('/eliminarEmpleado/:codigo',eliminarEmpleado);

export default router;
