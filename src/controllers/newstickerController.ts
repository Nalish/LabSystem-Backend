import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

// @desc    Get all news tickers
// @route   GET /api/news
export const getAllNews = asyncHandler(async (req: Request, res: Response) => {
  const { rows } = await pool.query("SELECT * FROM news_ticker ORDER BY created_at DESC");
  res.status(200).json(rows);
});

// @desc    Get single news by ID
// @route   GET /api/news/:id
export const getNewsById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { rows } = await pool.query("SELECT * FROM news_ticker WHERE news_id = $1", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "News item not found" });
  }

  res.status(200).json(rows[0]);
});

// @desc    Create news ticker
// @route   POST /api/news
export const createNews = asyncHandler(async (req: Request, res: Response) => {
  const { message, is_active } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO news_ticker (message, is_active) VALUES ($1, $2) RETURNING *",
    [message, is_active ?? true]
  );
  res.status(201).json(rows[0]);
});

// @desc    Update news ticker
// @route   PUT /api/news/:id
export const updateNews = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { message, is_active } = req.body;
  const { rows } = await pool.query(
    "UPDATE news_ticker SET message = $1, is_active = $2 WHERE news_id = $3 RETURNING *",
    [message, is_active, id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: "News item not found" });
  }

  res.status(200).json(rows[0]);
});

// @desc    Delete news ticker
// @route   DELETE /api/news/:id
export const deleteNews = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { rowCount } = await pool.query("DELETE FROM news_ticker WHERE news_id = $1", [id]);

  if (rowCount === 0) {
    return res.status(404).json({ message: "News item not found" });
  }

  res.status(200).json({ message: "News item deleted" });
});
