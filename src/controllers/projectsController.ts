// src/controllers/projectController.ts
import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

// GET /api/projects
export const getAllProjects = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM projects ORDER BY project_id DESC");
  res.status(200).json(result.rows);
});

// GET /api/projects/:id
export const getProjectById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM projects WHERE project_id = $1", [id]);

  if (result.rows.length === 0) {
    res.status(404).json({ message: "Project not found" });
    return;
  }

  res.status(200).json(result.rows[0]);
});

// POST /api/projects
export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const { title, description, type, status, tags, image } = req.body;

  const result = await pool.query(
    `INSERT INTO projects (title, description, type, status, tags, image)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [title, description, type, status, tags, image]
  );

  res.status(201).json({ message: "Project created successfully", project: result.rows[0] });
});

// PUT /api/projects/:id
export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, type, status, tags, image } = req.body;

  const result = await pool.query(
    `UPDATE projects
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         type = COALESCE($3, type),
         status = COALESCE($4, status),
         tags = COALESCE($5, tags),
         image = COALESCE($6, image)
     WHERE project_id = $7
     RETURNING *`,
    [title, description, type, status, tags, image, id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json(result.rows[0]);
});


// DELETE /api/projects/:id
export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await pool.query("DELETE FROM projects WHERE project_id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    res.status(404).json({ message: "Project not found" });
    return;
  }

  res.status(200).json({ message: "Project deleted successfully" });
});
