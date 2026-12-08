import { pool } from '../config/db.js';

const ProjectModel = {
  async findAll() {
    const { rows } = await pool.query('SELECT * FROM projects ORDER BY id ASC');
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    return rows[0] || null;
  },

  async create({ name, description, status = 'Not Started', clientId }) {
    const { rows } = await pool.query(
      `INSERT INTO projects (name, description, status, client_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, description, status, clientId]
    );
    return rows[0];
  },

  async updateById(id, { name, description, status }) {
    const { rows } = await pool.query(
      `UPDATE projects
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           status = COALESCE($3, status)
       WHERE id = $4
       RETURNING *`,
      [name ?? null, description ?? null, status ?? null, id]
    );
    return rows[0] || null;
  },

  async deleteById(id) {
    const { rows } = await pool.query(
      'DELETE FROM projects WHERE id = $1 RETURNING *',
      [id]
    );
    return rows[0] || null;
  },
};

export default ProjectModel;