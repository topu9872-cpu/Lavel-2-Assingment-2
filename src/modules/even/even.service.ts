import type { Response } from "express";
import { globalResponse } from "../../utils/globalResponse";
import type { Event, UpdateEvent } from "../../types/Events";
import { pool } from "../../config/db";
import type { QueryResult } from "pg";

export const eventCreateService = async (
  res: Response,
  body: Event,
  organizer_id: number,
) => {
  try {
    const { title, description, category, date, location, total_seats, price } =
      body;

    const result = await pool.query(
      `
        INSERT INTO events(
          title, description, category, date, location,
          total_seats, available_seats, price, organizer_id
        )
        VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8)
        RETURNING *
      `,
      [
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
        organizer_id,
      ],
    );

    return result;
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};
export const getAllEventsService = async (
  res: Response,
  search?: string,
  sortBy?: string,
) => {
  try {
    const result = await pool.query(
      `
        SELECT * FROM events
        WHERE
          ($1::text IS NULL
            OR title ILIKE '%' || $1 || '%'
            OR description ILIKE '%' || $1 || '%')
          AND ($2::text IS NULL OR category ILIKE $2)
      `,
      [search?.trim() || null, sortBy?.trim() || null],
    );
    return result;
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};

export const getEvetntByIdService = async (res: Response, id: number) => {
  try {
    const result = await pool.query(
      `
  SELECT * FROM events WHERE id=$1
  `,
      [id],
    );
    return result;
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};

export const updateEventService = async (
  body: UpdateEvent,
  id: number,
  organizer_id: number,
): Promise<QueryResult> => {
  const event = await pool.query(
    `SELECT organizer_id FROM events WHERE id = $1`,
    [id],
  );

  if (event.rows.length === 0) {
    throw new Error("event not found");
  }

  if (Number(event.rows[0].organizer_id) !== organizer_id) {
    throw new Error("Forbidden");
  }

  // Update event
  const { title, description, category, date, location, total_seats, price } =
    body;

  const result = await pool.query(
    `
    UPDATE events SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      category = COALESCE($3, category),
      date = COALESCE($4, date),
      location = COALESCE($5, location),
      total_seats = COALESCE($6, total_seats),
      price = COALESCE($7, price),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $8 AND organizer_id = $9
    RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      id,
      organizer_id,
    ],
  );

  return result;
};

export const deleteEventService = async (id: number, organizer_id: number) => {
  try {
    const result = await pool.query(
      `
  DELETE FROM events WHERE id=$1 AND organizer_id=$2 RETURNING *
  `,
      [id, organizer_id],
    );

    return result;
  } catch (error: any) {
    console.error("error from service:", error.message);
    throw error.message;
  }
};
