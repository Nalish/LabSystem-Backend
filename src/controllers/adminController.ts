import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

export const getAllAdmins = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM admins ORDER BY created_at DESC");
  res.status(200).json(result.rows);
});

export const getAdminById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM admins WHERE admin_id = $1", [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Admin not found" });
  }

  res.status(200).json(result.rows[0]);
});

export const createAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { username, email, password_hash, role } = req.body;
  const result = await pool.query(
    "INSERT INTO admins (username, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *",
    [username, email, password_hash, role || "admin"]
  );
  res.status(201).json(result.rows[0]);
});

export const updateAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, email, password_hash, role } = req.body;
  const result = await pool.query(
    "UPDATE admins SET username = $1, email = $2, password_hash = $3, role = $4 WHERE admin_id = $5 RETURNING *",
    [username, email, password_hash, role, id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Admin not found" });
  }

  res.status(200).json(result.rows[0]);
});

export const deleteAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM admins WHERE admin_id = $1 RETURNING *", [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Admin not found" });
  }

  res.status(200).json({ message: "Admin deleted" });
});
