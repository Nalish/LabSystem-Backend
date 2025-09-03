import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

// Get all media
export const getAllMedia = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM media ORDER BY uploaded_at DESC");
  res.status(200).json(result.rows);
});

// Get media by ID
export const getMediaById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM media WHERE media_id = $1", [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Media not found" });
  }

  res.status(200).json(result.rows[0]);
});

// Create new media
export const createMedia = asyncHandler(async (req: Request, res: Response) => {
  const { title, file_url, category } = req.body;
  const result = await pool.query(
    "INSERT INTO media (title, file_url, category) VALUES ($1, $2, $3) RETURNING *",
    [title, file_url, category]
  );
  res.status(201).json(result.rows[0]);
});

// Update media
export const updateMedia = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, file_url, category } = req.body;
  const result = await pool.query(
    "UPDATE media SET title = $1, file_url = $2, category = $3 WHERE media_id = $4 RETURNING *",
    [title, file_url, category, id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Media not found" });
  }

  res.status(200).json(result.rows[0]);
});

// Delete media
export const deleteMedia = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM media WHERE media_id = $1 RETURNING *", [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Media not found" });
  }

  res.status(200).json({ message: "Media deleted" });
});
