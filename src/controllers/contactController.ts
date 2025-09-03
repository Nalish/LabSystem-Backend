import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

// @desc    Get all contacts
// @route   GET /api/contacts
export const getAllContacts = asyncHandler(async (req: Request, res: Response) => {
  const { rows } = await pool.query("SELECT * FROM contacts ORDER BY created_at DESC");
  res.status(200).json(rows);
});

// @desc    Get single contact by ID
// @route   GET /api/contacts/:id
export const getContactById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { rows } = await pool.query("SELECT * FROM contacts WHERE contact_id = $1", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "Contact not found" });
  }

  res.status(200).json(rows[0]);
});

// @desc    Create a new contact
// @route   POST /api/contacts
export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, message } = req.body;

  const { rows } = await pool.query(
    "INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING *",
    [name, email, message]
  );

  res.status(201).json(rows[0]);
});

// @desc    Delete a contact
// @route   DELETE /api/contacts/:id
export const deleteContact = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const { rowCount } = await pool.query("DELETE FROM contacts WHERE contact_id = $1", [id]);

  if (rowCount === 0) {
    return res.status(404).json({ message: "Contact not found" });
  }

  res.status(200).json({ message: "Contact deleted" });
});
