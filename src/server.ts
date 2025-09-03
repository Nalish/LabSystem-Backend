import dotenv from "dotenv"
import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRoutes from "./routes/userRoutes"
import toolsRoutes from "./routes/toolsRoutes"
import ProjectRoutes from "./routes/projectRoutes"
import newsTicketRoutes from "./routes/newsTicketRoutes"
import mediaRoutes from "./routes/mediaRoutes"
import eventsRoutes from "./routes/eventsRoutes"
import contactRoutes from "./routes/contactRoutes"
import authRoutes from "./routes/authRoutes"
import adminRoutes from "./routes/adminRoutes"

//configure dotenv
dotenv.config()

//create an instance of express
const app=express()

//middlewares
app.use(express.json())//for parsing application/json3
app.use(express.urlencoded({extended:true}))// for parsing application/x-www-form-urlencoded
app.use(cookieParser()) || 3000


app.use(cors({
    origin:"http://localhost:8080",
    methods:"GET,PUT,DELETE",
    credentials:true
}))

app.use("/users",userRoutes)
app.use("/tools",toolsRoutes)
app.use("/projects",ProjectRoutes)
app.use("/newsTicket",newsTicketRoutes)
app.use("/media",mediaRoutes)
app.use("/events",eventsRoutes)
app.use("/contact",contactRoutes)
app.use("/auth",authRoutes)
app.use("/admin",adminRoutes)
const port=process.env.PORT

app.listen(port ,()=>{
    console.log(`Server is running on port ${port}`)
})

