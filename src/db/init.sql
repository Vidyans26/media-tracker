-- Basic tables needed to start building backend features.
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS media_entries (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  media_type VARCHAR(20) NOT NULL CHECK (media_type IN ('book', 'movie', 'series')),
  status VARCHAR(30) NOT NULL DEFAULT 'planned',
  rating NUMERIC(3,1),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
