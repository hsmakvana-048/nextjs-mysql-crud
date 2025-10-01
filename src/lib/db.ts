import mysql from 'mysql2/promise';

export async function connectDB() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'nextuser',
        password: '3636',
        database: 'student_db',
        port: 3306
    });
    return connection;
}