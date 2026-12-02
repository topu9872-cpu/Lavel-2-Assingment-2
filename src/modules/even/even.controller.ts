import type { RequestHandler } from "express";
import { globalResponse } from "../../utils/globalResponse";
import { eventValidation } from "../../validators/event.validators";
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
      return globalResponse(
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
      return globalResponse(res, "you are Forbidden", 403, false);
    }
    const result = await eventCreateService(res, validation.data, id);
    if (res.headersSent) return;
    if (!("rowCount" in result) || result.rowCount === 0) {
      return globalResponse(res, "Failed to create event", 400, false);
    }
    return globalResponse(res, "Event created successfully", 201, true, result);
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};

export const getAllEventsController: RequestHandler = async (req, res) => {
  try {
    const search = req.query.search ? String(req.query.search) : undefined;

    const sortBy = req.query.sortBy ? String(req.query.sortBy) : undefined;

    const result = await getAllEventsService(res, search, sortBy);

    if (!("rowCount" in result)) return;
    if (result.rowCount === 0) {
      return globalResponse(res, "not found this item", 200, true, []);
    }

    return globalResponse(
      res,
      "Events retrieved successfully",
      200,
      true,
      result.rows,
    );
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};

export const getEvetntByIdController: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    if (!Number.isInteger(id) || Number(id) <= 0) {
      return globalResponse(res, "Invalid event ID", 400, false);
    }
    const result = await getEvetntByIdService(res, Number(id));
    if (!("rowCount" in result)) return;
    if (result.rowCount === 0) {
      return globalResponse(res, "This item is not found", 404, false, []);
    }
    return globalResponse(
      res,
      "Event retrieved successfully",
      500,
      false,
      result.rows,
    );
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};

export const updateEventController: RequestHandler = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const organizer_id = (req as any).user.id;
    const organizer_role = (req as any).user.role;

    if (!Number.isInteger(id) || id <= 0) {
      return globalResponse(res, "Invalid event ID", 400, false);
    }

    if (organizer_role !== "organizer") {
      return globalResponse(res, "You are forbidden", 403, false);
    }

    const result = await updateEventService(req.body, id, organizer_id);

    return globalResponse(
      res,
      "Event updated successfully",
      200,
      true,
      result.rows[0],
    );
  } catch (error: unknown) {
    console.error("UPDATE EVENT ERROR:", error);

    if (error instanceof Error) {
      if (error.message === "event not found") {
        return globalResponse(
          res,
          "The event you are trying to update does not exist.",
          404,
          false,
        );
      }

      if (error.message === "Forbidden") {
        return globalResponse(
          res,
          "You are not authorized to update this event.",
          403,
          false,
        );
      }
    }

    return globalResponse(
      res,
      "Something went wrong while updating the event. Please try again later.",
      500,
      false,
    );
  }
};

export const deleteEventController: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const eventId = Number(id);
    const organizer_id = (req as any).user.id;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return globalResponse(res, "Invalid event ID", 400, false);
    }

    const result = await deleteEventService(eventId, organizer_id);
    if (result.rowCount === 0) {
      return globalResponse(res, "Event not found", 404, false);
    }
    return globalResponse(res, "Event deleted successfully", 200, true, null);
  } catch (error: any) {
    return globalResponse(res, error.message, 500, false, error);
  }
};
