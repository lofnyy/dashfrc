-- Tutorial images table (Eğitim içinde fotoğraflar)
CREATE TABLE IF NOT EXISTS tutorial_images (
  id BIGSERIAL PRIMARY KEY,
  tutorial_id BIGINT NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  position INTEGER NOT NULL DEFAULT 0, -- Fotoğrafın içerikteki sırası
  uploaded_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index
CREATE INDEX IF NOT EXISTS idx_tutorial_images_tutorial ON tutorial_images(tutorial_id);
