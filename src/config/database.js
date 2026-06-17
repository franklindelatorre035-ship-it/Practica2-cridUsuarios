import mysql from 'mysql2/promise';

// Crea un pool de conexiones reutilizable leyendo las variables del .env
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  
  // Configuraciones de optimización del pool
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función auxiliar para que la ruta /health verifique si MySQL está activo
export async function checkDatabaseConnection() {
  const connection = await pool.getConnection();

  try {
    // ping comprueba que la conexión responda
    await connection.ping();
    return true;
  } finally {
    // Siempre liberamos la conexión para devolverla al pool
    connection.release();
  }
}