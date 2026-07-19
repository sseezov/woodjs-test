import Fastify from 'fastify';
import path from 'node:path';
import fastifyPostgres from '@fastify/postgres';
import { loadEnvFile } from 'node:process';

if (!process.env.CONNECTION_STRING) {
  loadEnvFile('.env');
}

const __dirname = import.meta.dirname;

const fastify = Fastify({
  logger: true,
});

fastify.register(fastifyPostgres, {
  connectionString: process.env.CONNECTION_STRING,
});

// API
  fastify.register(import('./usersController.js'), { prefix: '/apiv1' });

try {
  await fastify.listen({ port: 3000, host: '0.0.0.0' });
}
catch (err) {
  fastify.log.error(err);
  process.exit(1);
}