import type { RequestHandler } from "express";
import { golbasResponse } from "../utils/globalResponse";
import { eventValidation } from "../validators/event.validators";
import {
  deleteEventService,
  eventCreateService,
  getAllEventsService,
  getEvetntByIdService,
  updateEventService,
} from "./even.service";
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

    const { id } = (req as any).user;
    const organizer_role = (req as any).user.role;
    if (organizer_role !== "organizer") {
      return golbasResponse(res, "you are Forbidden", 403, false);
    }
    const result = await eventCreateService(res, validation.data, id);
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
    const search = req.query.search ? String(req.query.search) : undefined;

    const sortBy = req.query.sortBy ? String(req.query.sortBy) : undefined;

    const result = await getAllEventsService(res, search, sortBy);
    console.log(result);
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

export const getEvetntByIdController: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    if (!Number.isInteger(id) || Number(id) <= 0) {
      return golbasResponse(res, "Invalid event ID", 400, false);
    }
    const result = await getEvetntByIdService(res, Number(id));
    if (!("rowCount" in result)) return;
    if (result.rowCount === 0) {
      return golbasResponse(res, "This item is not found", 404, false, []);
    }
    return golbasResponse(
      res,
      "Event retrieved successfully",
      500,
      false,
      result.rows,
    );
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};

export const updateEventController: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const organizer_id = (req as any).user.id;
    const organizer_role = (req as any).user.role;
    if (Number(id) <= 0) {
      return golbasResponse(res, "Invalid event ID", 400, false);
    }
    if (organizer_role !== "organizer") {
      return golbasResponse(res, "you are Forbidden", 403, false);
    }
    const result = await updateEventService(req.body, Number(id), organizer_id);

    if (result.rows[0].length === 0) {
      return golbasResponse(res, "Event not found", 404, false);
    }

    return golbasResponse(res, "Event updated successfully", 200, true, result);
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};

export const deleteEventController: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const eventId = Number(id);
    const organizer_id = (req as any).user.id;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return golbasResponse(res, "Invalid event ID", 400, false);
    }

    const result = await deleteEventService(eventId, organizer_id);
    console.log(result);
    if (result.rowCount === 0) {
      return golbasResponse(res, "Event not found", 404, false);
    }
    return golbasResponse(res, "Event deleted successfully", 200, true, null);
  } catch (error: any) {
    return golbasResponse(res, error.message, 500, false, error);
  }
};
