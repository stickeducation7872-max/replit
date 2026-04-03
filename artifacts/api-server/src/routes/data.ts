import { Router } from "express";
import pg from "pg";

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const router = Router();

router.get("/courses", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, description, price, mrp, tag, emoji, color_1, color_2, color_3, sort_order FROM courses WHERE is_active = true ORDER BY sort_order ASC"
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

router.get("/free-courses", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, emoji, title, description, sort_order FROM free_courses WHERE is_active = true ORDER BY sort_order ASC"
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch free courses" });
  }
});

router.get("/notes", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, category, semester, file_size, icon, download_url, sort_order FROM university_notes WHERE is_active = true ORDER BY sort_order ASC"
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

router.get("/config", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT key, value FROM site_config");
    const config: Record<string, string> = {};
    rows.forEach((r: { key: string; value: string }) => { config[r.key] = r.value; });
    res.json(config);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch config" });
  }
});

export default router;
