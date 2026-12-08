import { pool } from '../config/db.js';

const ClientModel = {
  async findAll() {
    const { rows } = await pool.query('SELECT * FROM clients ORDER BY id ASC');
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query('SELECT * FROM clients WHERE id = $1', [id]);
    return rows[0] || null;
  },

  async create({ name, email, phone }) {
    const { rows } = await pool.query(
      'INSERT INTO clients (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
      [name, email, phone]
    );
    return rows[0];
  },

  async deleteById(id) {
    const { rows } = await pool.query(
      'DELETE FROM clients WHERE id = $1 RETURNING *',
      [id]
    );
    return rows[0] || null;
  },
};

export default ClientModel;