import { pool } from '../config/db.js';
import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLSchema,
  GraphQLList,
  GraphQLNonNull,
  GraphQLEnumType,
} from 'graphql';

// Project Type
const ProjectType = new GraphQLObjectType({
  name: 'Project',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    description: { type: GraphQLString },
    status: { type: GraphQLString },
    client: {
      type: ClientType,
      async resolve(parent) {
        const res = await pool.query('SELECT * FROM clients WHERE id = $1', [
          parent.client_id,
        ]);
        return res.rows[0];
      },
    },
  }),
});

// Client Type
const ClientType = new GraphQLObjectType({
  name: 'Client',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
  }),
});

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    projects: {
      type: new GraphQLList(ProjectType),
      async resolve() {
        const res = await pool.query('SELECT * FROM projects ORDER BY id ASC');
        return res.rows;
      },
    },
    project: {
      type: ProjectType,
      args: { id: { type: GraphQLID } },
      async resolve(parent, args) {
        const res = await pool.query('SELECT * FROM projects WHERE id = $1', [
          args.id,
        ]);
        return res.rows[0];
      },
    },
    clients: {
      type: new GraphQLList(ClientType),
      async resolve() {
        const res = await pool.query('SELECT * FROM clients ORDER BY id ASC');
        return res.rows;
      },
    },
    client: {
      type: ClientType,
      args: { id: { type: GraphQLID } },
      async resolve(parent, args) {
        const res = await pool.query('SELECT * FROM clients WHERE id = $1', [
          args.id,
        ]);
        return res.rows[0];
      },
    },
  },
});

// Mutations
const mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    // Add a client
    addClient: {
      type: ClientType,
      args: {
        name: { type: GraphQLNonNull(GraphQLString) },
        email: { type: GraphQLNonNull(GraphQLString) },
        phone: { type: GraphQLNonNull(GraphQLString) },
      },
      async resolve(parent, args) {
        const res = await pool.query(
          'INSERT INTO clients (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
          [args.name, args.email, args.phone]
        );
        return res.rows[0];
      },
    },

    // Delete a client (projects auto-delete via ON DELETE CASCADE)
    deleteClient: {
      type: ClientType,
      args: {
        id: { type: GraphQLNonNull(GraphQLID) },
      },
      async resolve(parent, args) {
        const res = await pool.query(
          'DELETE FROM clients WHERE id = $1 RETURNING *',
          [args.id]
        );
        return res.rows[0];
      },
    },

    // Add a project
    addProject: {
      type: ProjectType,
      args: {
        name: { type: GraphQLNonNull(GraphQLString) },
        description: { type: GraphQLNonNull(GraphQLString) },
        status: {
          type: new GraphQLEnumType({
            name: 'ProjectStatus',
            values: {
              new: { value: 'Not Started' },
              progress: { value: 'In Progress' },
              completed: { value: 'Completed' },
            },
          }),
          defaultValue: 'Not Started',
        },
        clientId: { type: GraphQLNonNull(GraphQLID) },
      },
      async resolve(parent, args) {
        const res = await pool.query(
          `INSERT INTO projects (name, description, status, client_id)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [args.name, args.description, args.status, args.clientId]
        );
        return res.rows[0];
      },
    },

    // Delete a project
    deleteProject: {
      type: ProjectType,
      args: {
        id: { type: GraphQLNonNull(GraphQLID) },
      },
      async resolve(parent, args) {
        const res = await pool.query(
          'DELETE FROM projects WHERE id = $1 RETURNING *',
          [args.id]
        );
        return res.rows[0];
      },
    },

    // Update a project
    updateProject: {
      type: ProjectType,
      args: {
        id: { type: GraphQLNonNull(GraphQLID) },
        name: { type: GraphQLString },
        description: { type: GraphQLString },
        status: {
          type: new GraphQLEnumType({
            name: 'ProjectStatusUpdate',
            values: {
              new: { value: 'Not Started' },
              progress: { value: 'In Progress' },
              completed: { value: 'Completed' },
            },
          }),
        },
      },
      async resolve(parent, args) {
        const res = await pool.query(
          `UPDATE projects
           SET name = COALESCE($1, name),
               description = COALESCE($2, description),
               status = COALESCE($3, status)
           WHERE id = $4
           RETURNING *`,
          [args.name ?? null, args.description ?? null, args.status ?? null, args.id]
        );
        return res.rows[0];
      },
    },
  },
});

export default new GraphQLSchema({
  query: RootQuery,
  mutation,
});