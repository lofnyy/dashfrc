-- DASHFRC - Fix Task Column Positions
-- Kanban board kolonlarının Canvas üzerindeki yerini korumak için x ve y koordinatlarını ekler

ALTER TABLE task_columns ADD COLUMN IF NOT EXISTS x DOUBLE PRECISION DEFAULT 0;
ALTER TABLE task_columns ADD COLUMN IF NOT EXISTS y DOUBLE PRECISION DEFAULT 0;

-- Mevcut kolonları belli bir düzene oturt (opsiyonel ama düzenli durması için iyi olur)
-- UPDATE task_columns SET x = position * 350 + 50, y = 50 WHERE x = 0 AND y = 0;

COMMENT ON COLUMN task_columns.x IS 'Canvas üzerindeki X koordinatı';
COMMENT ON COLUMN task_columns.y IS 'Canvas üzerindeki Y koordinatı';
