import { createMenu,updateMenu,deleteMenu,getMenu } from "../controller/menuController.js";
import { authorizeRoles } from "../middleware/authorizeMiddleware.js";
import authenticate from '../middleware/authMiddleware.js'
import express from "express"

const router=express.Router()

router.get('/',authenticate,authorizeRoles("CANTEEN_ADMIN"),getMenu)
router.post('/',authenticate,authorizeRoles("CANTEEN_ADMIN"),createMenu)
router.patch('/:id',authenticate,authorizeRoles("CANTEEN_ADMIN"),updateMenu)
router.delete('/:id',authenticate,authorizeRoles("CANTEEN_ADMIN"),deleteMenu)

export default router