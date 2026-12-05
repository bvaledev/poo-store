CREATE TABLE
    orders (
        id SERIAL PRIMARY KEY,
        total NUMERIC(10, 2) NOT NULL,
        cancelled BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW ()
    );