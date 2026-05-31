CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    email TEXT UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE refresh_tokens (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    token_hash TEXT UNIQUE NOT NULL,

    family_id TEXT NOT NULL,

    user_id UUID NOT NULL REFERENCES users(id)
    ON DELETE CASCADE,

    used_at TIMESTAMP,

    expires_at TIMESTAMP NOT NULL,

    created_at TIMESTAMP DEFAULT NOW()
);


CREATE INDEX idx_refresh_family
ON refresh_tokens(family_id);

CREATE INDEX idx_refresh_user
ON refresh_tokens(user_id);

CREATE INDEX idx_refresh_token
ON refresh_tokens(token_hash);