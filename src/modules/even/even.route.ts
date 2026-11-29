import { Router } from "express";
import {
  deleteEventController,
  eventCreateController,
  getAllEventsController,
  getEvetntByIdController,
  updateEventController,
} from "./even.controller";
import { varifyToken } from "../../middleware/auth.middleware";

const router = Router();

router.post("/", varifyToken, eventCreateController);
router.get("/", getAllEventsController);
router.get("/:id", getEvetntByIdController);
router.patch("/:id", varifyToken,updateEventController)
router.delete("/:id", varifyToken,deleteEventController)

export default router;
