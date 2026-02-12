import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pg;
const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'heritage_chain',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
});
pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});
pool.on('connect', () => {
    console.log('✅ Connected to PostgreSQL database');
});
export default pool;
//# sourceMappingURL=connection.js.map