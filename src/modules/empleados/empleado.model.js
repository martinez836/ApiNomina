import dbConn  from "../../config/dbConexion.js";

export async function getEmpleadosAll()
{
    const [rows] = await dbConn.query('SELECT * FROM empleado ORDER BY direccion DESC');
    return rows;
}

export async function getEmpleadoName(nombre)
{
    const [rows] = await dbConn.query('SELECT * FROM empleado WHERE nombreCompleto = ? ', [nombre]);
    return rows[0];
}

export async function createEmpleado(data)
{
    let email = data.email;

    const [existeEmail] = await dbConn.query('SELECT * FROM empleado WHERE email = ?', [email]);
    if(existeEmail.length > 0){
        throw new Error('El email ya existe');
    }

    const nuevoEmpleado = {
        codigo: data.codigo,
        nombreCompleto: data.nombreCompleto,
        direccion: data.direccion,
        telefono: data.telefono,
        fechaNacimiento: data.fechaNacimiento,
        estado: data.estado,
    };

    const [result] = await dbConn.query('INSERT INTO empleado SET ?',[nuevoEmpleado]);
    return result;
}

export async function updateEmpleado(codigo, data)
{
    const result = await dbConn.query('UPDATE empleado SET ? WHERE codigo = ?',[data,codigo]);
    return result;
}

export async function deleteEmpleado(codigo)
{
    const result = dbConn.query('DELETE FROM empleado WHERE codigo = ?',[codigo]);
    return result;
}