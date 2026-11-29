import { Router } from "express";
import { bookingsCreateController, cancelBookingsController, getSpasicUserBookingsController } from "./bookings.controller";
import  { varifyToken } from "../../middleware/auth.middleware";

const router=Router()
router.post('/',varifyToken, bookingsCreateController)
router.get('/',varifyToken,getSpasicUserBookingsController)
router.patch('/:id/cancel',varifyToken,cancelBookingsController)

export default router