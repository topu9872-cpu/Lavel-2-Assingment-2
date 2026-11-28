import type { RequestHandler } from "express";
import { golbasResponse } from "../utils/globalResponse";
import { eventValidation } from "../validators/event.validators";
import { eventCreateService, getAllEventsService } from "./even.service";
export const eventCreateController: RequestHandler = async (req, res) => {
  try {
    const validation = eventValidation.safeParse(req.body);
    if (!validation.success) {
      return golbasResponse(
        res,
        "Validation failed",
        400,
        false,
        validation.error.issues,
      );
    }

    const organizer_id = (req as any).user.id;
    const organizer_role = (req as any).user.role;
    if (organizer_role !== "organizer") {
      return golbasResponse(res, "you are Forbidden", 403, false);
    }
    const result = await eventCreateService(res, validation.data, organizer_id);
    if (res.headersSent) return;
    if (!("rowCount" in result) || result.rowCount === 0) {
      return golbasResponse(res, "Failed to create event", 400, false);
    }

    return golbasResponse(res, "Event created successfully", 201, true, result);
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};

export const getAllEventsController: RequestHandler = async (req, res) => {
  try {
   const search = req.query.search
  ? String(req.query.search)
  : undefined;

const sortBy = req.query.sortBy
  ? String(req.query.sortBy)
  : undefined;

    const result = await getAllEventsService(res, search, sortBy);
    console.log(result)
    if (!("rowCount" in result)) return;
    if (result.rowCount === 0) {
      return golbasResponse(res, "not found this item", 200, true, []);
    }

    return golbasResponse(
      res,
      "Events retrieved successfully",
      200,
      true,
      result.rows,
    );
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};
