import { Router } from "express";
import {
  eventCreateController,
  getAllEventsController,
} from "./even.controller";
import { varifyToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/", varifyToken, eventCreateController);
router.get("/", getAllEventsController);
// router.get('/:id')
// router.patch('/:id')
// router.delete('/:id')

export default router;
