import express from 'express';
import 'colors';
import cors from 'cors';
import dotenv from 'dotenv';
import { graphqlHTTP } from 'express-graphql';
import schema from './schema/schema.js';
import { connectDB } from './config/db.js';
import 'dotenv/config';

dotenv.config();

const port = process.env.PORT || 5000;
const app = express();

app.use(cors());

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: process.env.NODE_ENV === 'development',
  })
);

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server running on port ${port}`.yellow.bold);
  });
};

startServer();