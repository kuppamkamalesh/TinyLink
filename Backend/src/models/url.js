import pool from "../config/db.js";

// 1. Create a new short link
export async function createLink(code, target_url) {
  const query = `
    INSERT INTO links (code, target_url)
    VALUES ($1, $2)
    RETURNING *;
  `;
  const values = [code, target_url];
  const result = await pool.query(query, values);
  return result.rows[0];
}

// 2. Get all links
export async function getAllLinks() {
  const query = `SELECT * FROM links ORDER BY created_at DESC;`;
  const result = await pool.query(query);
  return result.rows;
}

// 3. Get a link by its code
export async function getLinkByCode(code) {
  const query = `SELECT * FROM links WHERE code = $1;`;
  const result = await pool.query(query, [code]);
  return result.rows[0];
}

// 4. Delete a link
export async function deleteLink(code) {
  const query = `DELETE FROM links WHERE code = $1;`;
  const result = await pool.query(query, [code]);
  return result.rowCount; // 1 if deleted, 0 if not found
}

// 5. Increment clicks + update last_clicked
export async function incrementClick(code) {
  const query = `
    UPDATE links
    SET clicks = clicks + 1,
        last_clicked = NOW()
    WHERE code = $1;
  `;
  await pool.query(query, [code]);
}
