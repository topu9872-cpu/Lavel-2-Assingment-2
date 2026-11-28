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
  } catch (error) {
    return golbasResponse(res, "", 500, false, error);
  }
};
