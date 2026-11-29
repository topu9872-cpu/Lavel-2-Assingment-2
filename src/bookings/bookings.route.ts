import { Router } from "express";
import { bookingsCreateController } from "./bookings.controller";
import  { varifyToken } from "../middleware/auth.middleware";

const router=Router()
router.post('/',varifyToken, bookingsCreateController)
// router.get('/',)
// router.patch('/:id/cancel',)

export default router