import express from "express"
import { loginUser, registerUser } from "../controllers/authController";
import { deleteUser } from "../controllers/usersController";

 const router=express.Router()

 router.post("/register",registerUser)
 router.post("/login",loginUser)
 router.post("/delete",deleteUser)

 export default router;