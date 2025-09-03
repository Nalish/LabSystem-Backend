// src/controllers/userController.ts
import { Request, Response } from "express";
import asyncHandler from "../middlewares/asyncHandler";
import bcrypt from "bcrypt";
import pool from "../db/db";

// GET /api/users
export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT user_id, full_name, email, role, is_active, profile_image, created_at FROM users ORDER BY created_at DESC");
  res.status(200).json(result.rows);
});

// GET /api/users/:id
export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT user_id, full_name, email, role, is_active, profile_image FROM users WHERE user_id = $1", [id]);
  if (result.rows.length === 0) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json(result.rows[0]);
});

// POST /api/users
export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const { full_name, email, password, role, profile_image } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, role, profile_image)
     VALUES ($1, $2, $3, $4, $5) RETURNING user_id, full_name, email, role, created_at`,
    [full_name, email, hashedPassword, role || 'user', profile_image]
  );
  res.status(201).json({ message: "User created", user: result.rows[0] });
});

// PUT /api/users/:id
export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { full_name, email, role, is_active, profile_image } = req.body;
  const result = await pool.query(
    `UPDATE users
     SET full_name = $1, email = $2, role = $3, is_active = $4, profile_image = $5, updated_at = NOW()
     WHERE user_id = $6 RETURNING user_id, full_name, email, role, is_active, profile_image`,
    [full_name, email, role, is_active, profile_image, id]
  );
  if (result.rowCount === 0) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json({ message: "User updated", user: result.rows[0] });
});

// DELETE /api/users/:id
export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM users WHERE user_id = $1 RETURNING *", [id]);
  if (result.rowCount === 0) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json({ message: "User deleted successfully" });
});
