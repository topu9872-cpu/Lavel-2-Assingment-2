import type { bookingsBody } from "../../types/Bookings";
import { pool } from "../../config/db";
import { globalResponse } from "../../utils/globalResponse";
import type { Response } from "express";
import type { QueryResult } from "pg";

export const bookingsCreateService = async (
  res: Response,
  data: bookingsBody,
  attendee_id: number,
) => {
  try {
    const { event_id, tickets_booked } = data;
    const result = await pool.query(
      `
    INSERT INTO bookings(
    event_id,
    attendee_id,
    tickets_booked,
    total_price

    ) SELECT id ,$2,$3,price * $3:: INTEGER FROM events WHERE id=$1 RETURNING *
    `,
      [event_id, attendee_id, tickets_booked],
    );
    await pool.query(
      `UPDATE events
   SET available_seats = available_seats - $1
   WHERE id = $2`,
      [tickets_booked, event_id],
    );
    const event = await pool.query(
      `SELECT available_seats, organizer_id FROM events WHERE id=$1`,
      [event_id],
    );

    if (Number(event.rows[0].organizer_id) === Number(attendee_id)) {
      return globalResponse(
        res,
        "Organizer cannot book their own event you are Forbidden",
        403,
        false,
      );
    }
    if (event.rows.length === 0) {
      return globalResponse(res, "Event not found", 400, false);
    }

    if (Number(event.rows[0].available_seats) === 0) {
      return globalResponse(res, "All tickets sold out", 400, false);
    }

    if (Number(event.rows[0].available_seats) < tickets_booked) {
      return globalResponse(res, "Not enough tickets available", 400, false);
    }
    return result;
  } catch (error: any) {
    console.error(error);
    throw error;
  }
};

export const getSpasicUserBookingsService = async (
  res: Response,
  attendee_id: number,
): Promise<QueryResult> => {
  try {
    const result = await pool.query(
      `
        SELECT * FROM bookings WHERE attendee_id=$1 ORDER BY created_at DESC
        `,
      [attendee_id],
    );

    return result;
  } catch (error: any) {
    throw error;
  }
};

export const cancelBookingsService = async (
  res: Response,
  user_id: number,
  id: number,
) => {
  try {
    const booking = await pool.query(
      `
        SELECT status,attendee_id FROM bookings WHERE id=$1
        `,
      [id],
    );

    if (booking.rows[0].attendee_id !== user_id) {
      return globalResponse(
        res,
        " booking belongs to another user ",
        403,
        false,
      );
    }
    if (booking.rows[0].status === "cancelled") {
      return globalResponse(res, "already cancelled", 409, false);
    }
    if (booking.rows.length === 0) {
      return globalResponse(res, "Booking not found", 404, false);
    }

    const result = await pool.query(
      `
    UPDATE bookings SET status='cancelled' WHERE id=$1 AND attendee_id=$2 RETURNING *
    `,
      [id, user_id],
    );

    return result;
  } catch (error: any) {
    return globalResponse(res, error.massage, 500, false);
  }
};
