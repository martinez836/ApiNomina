import dbConn from '../../config/dbConexion.js';
import {
    getEmpleadosAll,
    getEmpleadoName,
    createEmpleado,
    updateEmpleado,
    deleteEmpleado
} from './empleado.model.js';

export async function obtenerEmpleados(req,res)
{
    try {
        const empleados = await getEmpleadosAll();
        res.status(200).send({
            status:"ok",
            data:empleados,
        });
    } catch (error) {
        res.status(500).send({
            status:"error",
            message: error.code + "Mensaje:" + error.message,
        })
    }
}

export async function obtenerEmpleadosPorNombre(req,res)
{
    try {
        const nombre = req.params.nombre;
        const empleado = await getEmpleadoName(nombre);
        if(!empleado){
            throw{
                status:"error",
                message:"El empleado no existe",
                statusCode:404,
            };
        }
        res.status(200).send({
            status:"ok",
            data:empleado,
        });
    } catch (error) {
        res.status(500).send({
            status:"error",
            message: error.code + "Mensaje:" + error.message,
        })
    }
}

export async function crearEmpleado(req,res)
{
    try {
        let data = req.body;

        const result = await createEmpleado(data);
        res.status(200).send({
            status:"ok",
            data:result,
        })
    } catch (error) {
        res.status(500).send({
            status:"error"
        })
    }
}

export async function actualizarEmpleado(req,res)
{
    try {
        const codigo = req.params.codigo;
        let data = req.body;
        const result = await updateEmpleado(codigo,data);
        if(result.affectedRows === 0){
            throw{
                status:"error",
                message:"El empleado no fue encontrado",
                statusCode:404,
            }
        }
        res.status(200).send({
            status:"ok",
            data:result,
        })
    } catch (error) {
        res.status(500).send({
            status:"error",
            message: error.code + "Mensaje:" + error.message,
        })
    }
}

export async function eliminarEmpleado(req,res)
{
    try {
        const codigo = req.params.codigo;
        const result = await deleteEmpleado(codigo);
        if(result.affectedRows === 0)
        {
            throw {
                status:"error",
                message:"El empleado no fue encontrado",
                statusCode:404,
            }
        }
        res.status(200).send({
            status:"ok",
            data:result,
        })
    } catch (error) {
        res.status(500).send({
            status:"error",
            message: error.code + "Mensaje: " + error.message,
        })
    }
}