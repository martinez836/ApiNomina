import mysql from 'mysql2/promise';

const dbConn = await mysql.createConnection({
    host: process.env.HOST,
    user: process.env.DB_USER,
    database: process.env.DB_BASE,
    password: process.env.DB_PWD
})

try{
    await dbConn.connect();
}
catch(error){
    console.error('Error de conexion a la base de datos', error);
}

export default dbConn;