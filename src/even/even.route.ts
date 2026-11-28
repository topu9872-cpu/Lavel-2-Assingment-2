import { Router } from "express";
import { eventCreateController } from "./even.controller";
import { varifyToken } from "../middleware/auth.middleware";

const router=Router()

router.post('/',varifyToken, eventCreateController)
// router.get('/')
// router.get('/:id')
// router.patch('/:id')
// router.delete('/:id')

export default router