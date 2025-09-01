const pool = require('../db/connection');

// GET ALL
async function getAll(req, res) {
  try {
    const result = await pool.query(
      'SELECT * FROM salasdeaula WHERE removido = false ORDER BY salasdeaulaid ASC'
    );
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result.rows));
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
}

// GET BY ID
async function getById(req, res, id) {
  try {
    const result = await pool.query(
      'SELECT * FROM salasdeaula WHERE salasdeaulaid = $1 AND removido = false',
      [id]
    );
    if (result.rows.length === 0) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Sala não encontrada' }));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result.rows[0]));
    }
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
}

// CREATE
async function create(req, res, body) {
  try {
    const { descricao, localizacao, capacidade } = JSON.parse(body);
    const result = await pool.query(
      'INSERT INTO salasdeaula (descricao, localizacao, capacidade) VALUES ($1, $2, $3) RETURNING *',
      [descricao, localizacao, capacidade]
    );
    res.writeHead(201, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result.rows[0]));
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
}

// UPDATE
async function update(req, res, id, body) {
  try {
    const { descricao, localizacao, capacidade } = JSON.parse(body);
    const result = await pool.query(
      'UPDATE salasdeaula SET descricao=$1, localizacao=$2, capacidade=$3 WHERE salasdeaulaid=$4 AND removido=false RETURNING *',
      [descricao, localizacao, capacidade, id]
    );
    if (result.rows.length === 0) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Sala não encontrada' }));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result.rows[0]));
    }
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
}

// DELETE (soft delete)
async function remove(req, res, id) {
  try {
    const result = await pool.query(
      'UPDATE salasdeaula SET removido=true WHERE salasdeaulaid=$1 AND removido=false RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Sala não encontrada' }));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Soft delete efetuado', id }));
    }
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
}

module.exports = { getAll, getById, create, update, remove };

