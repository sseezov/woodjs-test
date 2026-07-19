export default async function usersRoutes(fastify) {
  // GET /users
  fastify.get('/users', async (req, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { rows } = await client.query('SELECT id, username, email, role, created_at, updated_at FROM users ORDER BY id');
      reply.send(rows);
    } finally {
      client.release();
    }
  });

  // GET /users/:id
  fastify.get('/users/:id', async (req, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { rows } = await client.query('SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = $1', [req.params.id]);
      if (rows.length === 0) {
        return reply.status(404).send({ error: 'User not found' });
      }
      reply.send(rows[0]);
    } finally {
      client.release();
    }
  });

  // POST /users
  fastify.post('/users', async (req, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { username, email, password, role } = req.body;
      const { rows } = await client.query(
        'INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role, created_at, updated_at',
        [username, email, password, role || 'user']
      );
      reply.status(201).send(rows[0]);
    } finally {
      client.release();
    }
  });

  // PUT /users/:id
  fastify.put('/users/:id', async (req, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { username, email, role } = req.body;
      const { rows } = await client.query(
        'UPDATE users SET username = $1, email = $2, role = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id, username, email, role, created_at, updated_at',
        [username, email, role || 'user', req.params.id]
      );
      if (rows.length === 0) {
        return reply.status(404).send({ error: 'User not found' });
      }
      reply.send(rows[0]);
    } finally {
      client.release();
    }
  });

  // DELETE /users/:id
  fastify.delete('/users/:id', async (req, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { rowCount } = await client.query('DELETE FROM users WHERE id = $1', [req.params.id]);
      if (rowCount === 0) {
        return reply.status(404).send({ error: 'User not found' });
      }
      reply.send({ success: true });
    } finally {
      client.release();
    }
  });
}