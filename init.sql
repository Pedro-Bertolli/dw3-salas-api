-- init.sql: cria tabela salasdeaula e alguns registros de exemplo
CREATE TABLE IF NOT EXISTS salasdeaula (
  salasdeaulaid SERIAL PRIMARY KEY,
  descricao VARCHAR(255) NOT NULL,
  localizacao VARCHAR(255) NOT NULL,
  capacidade INTEGER NOT NULL,
  removido BOOLEAN DEFAULT FALSE
);

INSERT INTO salasdeaula (descricao, localizacao, capacidade)
VALUES
  ('Laboratório de Informática', 'Bloco A - Sala 101', 30),
  ('Sala de Aula 2', 'Bloco B - Sala 203', 50)
ON CONFLICT DO NOTHING;

