import type { RequestHandler } from "express";
import {
  bookingsCreateService,
  cancelBookingsService,
  getSpasicUserBookingsService,
} from "./bookings.service";
import { bookingsValidation } from "../../validators/bookings.validators";
import type { bookingsBody } from "../../types/Bookings";
import { globalResponse } from "../../utils/globalResponse";

export const bookingsCreateController: RequestHandler = async (req, res) => {
  try {
    const data = bookingsValidation.safeParse(req.body);

    const attendee_id = (req as any).user.id;
    const attendee_role = (req as any).user.role;
    if (!data.success) {
      return globalResponse(
        res,
        "validation failed",
        400,
        false,
        data.error.issues,
      );
    }
    if (!attendee_id) {
      return globalResponse(res, "Not Found", 404, false);
    }

    if (attendee_role !== "attendee" && attendee_role !== "organizer") {
      return globalResponse(res, "You are Unauthorized", 403, false, []);
    }

    const result = await bookingsCreateService(
      res,
      data.data as bookingsBody,
      attendee_id,
    );
    if (!("rowCount" in result)) return;
    if (result.rowCount === 0) {
      return globalResponse(res, "Failed to book tickets", 400, false, []);
    }
    return globalResponse(
      res,
      "Tickets booked successfully",
      201,
      true,
      result.rows[0],
    );
  } catch (error: any) {
    console.error(error);
    return globalResponse(res, error.massage, 500, false, []);
  }
};

export const getSpasicUserBookingsController: RequestHandler = async (
  req,
  res,
) => {
  try {
    const attendee_id = (req as any).user.id;

    const result = await getSpasicUserBookingsService(res, attendee_id);
    return globalResponse(
      res,
      "Bookings retrieved successfully",
      200,
      true,
      result.rows,
    );
  } catch (error: any) {
    return globalResponse(res, error.massage, 500, false, []);
  }
};

export const cancelBookingsController: RequestHandler = async (req, res) => {
 
  try {
    const {id}=req.params
const user_id=(req as any).user.id
     const result = await cancelBookingsService(user_id,Number(id));
     if(!('rowCount' in result)) return
if(result.rowCount===0){
     return globalResponse(
    res,
    "Not Found",
    404,
    false,

  );
}
  return globalResponse(
    res,
    "Booking cancelled successfully",
    200,
    true,
    result,
  );
} catch (error: any) {
    if (error.message === "Booking not found") {
      return globalResponse(res, "Booking not found", 404, false);
    }

    if (error.message === "Forbidden") {
      return globalResponse(
        res,
        "You are not authorized to cancel this booking",
        403,
        false,
      );
    }

    if (error.message === "Already cancelled") {
      return globalResponse(res, "Booking already cancelled", 409, false);
    }

    console.error("CANCEL BOOKING ERROR:", error);

    return globalResponse(res, "Internal server error", 500, false);
  }

};
