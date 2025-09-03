import { Request, Response } from "express";
import pool from "../db/db";
import asyncHandler from "../middlewares/asyncHandler";

// Get all events
export const getAllEvents = asyncHandler(async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM events ORDER BY date DESC");
  res.status(200).json(result.rows);
});

// Get a single event by ID
export const getEventById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM events WHERE event_id = $1", [id]);
  if (result.rows.length === 0)
    return res.status(404).json({ message: "Event not found" });
  res.status(200).json(result.rows[0]);
});

// Create a new event
export const createEvent = asyncHandler(async (req: Request, res: Response) => {
  const { title, description, date, location, type, signup_link } = req.body;
  const result = await pool.query(
    `INSERT INTO events (title, description, date, location, type, signup_link) 
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [title, description, date, location, type, signup_link]
  );
  res.status(201).json(result.rows[0]);
});

// Update an event
export const updateEvent = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, date, location, type, signup_link } = req.body;
  const result = await pool.query(
    `UPDATE events 
     SET title = $1, description = $2, date = $3, location = $4, type = $5, signup_link = $6 
     WHERE event_id = $7 RETURNING *`,
    [title, description, date, location, type, signup_link, id]
  );
  if (result.rows.length === 0)
    return res.status(404).json({ message: "Event not found" });
  res.status(200).json(result.rows[0]);
});

// Delete an event
export const deleteEvent = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM events WHERE event_id = $1 RETURNING *", [id]);
  if (result.rows.length === 0)
    return res.status(404).json({ message: "Event not found" });
  res.status(200).json({ message: "Event deleted successfully" });
});
