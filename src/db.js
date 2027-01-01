import pg from "pg"
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })

const result = await pool.query("SELECT * FROM events")
console.log(result.rows)