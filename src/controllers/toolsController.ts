// src/controllers/toolController.ts
import { Request, Response } from "express";
import asyncHandler from "../middlewares/asyncHandler";
import pool from "../db/db";

// GET /api/tools
export const getAllTools = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM tools ORDER BY name ASC");
  res.status(200).json(result.rows);
});

// GET /api/tools/:id
export const getToolById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM tools WHERE tool_id = $1", [id]);
  if (result.rows.length === 0) {
    res.status(404);
    throw new Error("Tool not found");
  }
  res.status(200).json(result.rows[0]);
});

// POST /api/tools
export const createTool = asyncHandler(async (req: Request, res: Response) => {
  const { name, category, description, image_url } = req.body;
  const result = await pool.query(
    `INSERT INTO tools (name, category, description, image_url)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, category, description, image_url]
  );
  res.status(201).json({ message: "Tool created successfully", tool: result.rows[0] });
});

// PUT /api/tools/:id
export const updateTool = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, category, description, image_url } = req.body;

  const result = await pool.query(
    `UPDATE tools
     SET name = $1,
         category = $2,
         description = $3,
         image_url = $4
     WHERE tool_id = $5
     RETURNING *`,
    [name, category, description, image_url, id]
  );

  if (result.rowCount === 0) {
    res.status(404);
    throw new Error("Tool not found");
  }

  res.status(200).json({ message: "Tool updated", tool: result.rows[0] });
});

// DELETE /api/tools/:id
export const deleteTool = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await pool.query("DELETE FROM tools WHERE tool_id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    res.status(404);
    throw new Error("Tool not found");
  }

  res.status(200).json({ message: "Tool deleted successfully" });
});
