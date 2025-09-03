import {Request,Response} from "express"
import pool from "../db/db"
import asyncHandler from "../middlewares/asyncHandler"
import bcrypt from "bcryptjs"
import { generateToken } from './../utils/helpers/generateToken';


export const registerUser=asyncHandler(async(req:Request,res:Response)=>{
    const {name,email,password}=req.body
    //check if user exists
    const userExists=await pool.query(`SELECT user_id FROM users WHERE email=$1`,[email])

    if(userExists.rows.length>0){
        res.status(400).json({message:"User already exists"})
        return;
    }
    const salt=await bcrypt.genSalt(10)
    const hashedPassword =await bcrypt.hash(password,salt)

    //insert into user table
    const newUser =await pool.query(`INSERT INTO users(name,email,full_name,password_hash,role) VALUES($1,$2,$3,$4,$5) RETURNING *`)

    generateToken(res,newUser.rows[0].user_id,newUser.rows[0].role)

    res.status(201).json({
        message:"User registered successfully",
        user:newUser.rows[0]
    })
})

export const loginUser=asyncHandler(async(req:Request,res:Response)=>{
    const{email,password}=req.params

const userQuery=await pool.query(`SELECT users.user_id,users.full_name,users.email ,users.password_hash,users.role,users.profile_image,users.is_active WHERE email=$1`,[email])

if (userQuery.rows.length === 0) {
        res.status(401).json({ message: "Invalid email or password" });
        return;
    }

    //query the user
    const user=userQuery.rows[0]

    //compare passwords
    const isMatch=await bcrypt.compare(password,user.password_hash)
    if(!isMatch){
        res.status(401).json({message:"Invalid email or password"})
        return
    }
    //Generate JWT token
await generateToken(res,user.user_id,user.role)

    res.status(200).json({
        message: "Login successful",
        user: {
            id: user.user_id,
            name: user.full_name,
            email: user.email,
            role_id: user.role
          
        }
    })
})

export const logoutUser=asyncHandler(async(req:Request,res:Response)=>{
    //invalidate the cookies
   
    res.cookie("access_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict",
        expires: new Date(0) // Expire immediately
    });

    res.cookie("refresh_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict",
        expires: new Date(0) // Expire immediately
    });

    res.status(200).json({ message: "User logged out successfully" });

})


