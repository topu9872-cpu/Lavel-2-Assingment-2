import type { Response } from "express";
import { golbasResponse } from "../utils/globalResponse";
import type { Event } from "../types/Events";
import { pool } from "../config/db";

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
    return golbasResponse(res, error.message, 500, false, error);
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

    console.log("Search:", search);
    console.log("SortBy:", sortBy);
    console.log("Rows:", result.rows.length);

    return result;
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};
