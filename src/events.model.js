import { pool } from "./db.js"

export async function findAll() {
    const result = await pool.query("SELECT * FROM events")
    return result.rows
}

export async function findById(id) {
    const result = await pool.query("SELECT * FROM events WHERE id = $1", [id])
    return result.rows[0]
}

export async function add(title, city, date, cap) {
    const result = await pool.query(`INSERT INTO events (title, city, date, capacity) VALUES
        ($1, $2, $3, $4) RETURNING *`, [title, city, date, cap])
    return result.rows[0]
}

export async function update(id, title, city, date, cap) {
    const resultPut = await pool.query(`UPDATE events SET title = $1, city = $2, 
        date = $3, capacity = $4, updated_at = CURRENT_TIMESTAMP
     WHERE id = $5 RETURNING *`, [title, city, date, cap, id])
    return resultPut.rows[0]
}

export async function del(id) {
    const result = await pool.query(`DELETE FROM events WHERE id = $1 RETURNING *`, [id])
    return result.rows[0]
}