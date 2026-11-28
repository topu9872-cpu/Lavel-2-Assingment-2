import { Router } from "express";
import {
  eventCreateController,
  getAllEventsController,
  getEvetntByIdController,
} from "./even.controller";
import { varifyToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/", varifyToken, eventCreateController);
router.get("/", getAllEventsController);
router.get("/:id", getEvetntByIdController);
// router.patch('/:id')
// router.delete('/:id')

export default router;
