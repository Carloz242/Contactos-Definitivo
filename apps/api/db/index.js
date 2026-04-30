import { Client } from 'pg';

console.log(process.env.DB_URI);

const db = new Client({
  connectionString: process.env.DB_URI,
});
export default db;
