import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import menuRoutes from './routes/menuRoutes.js'
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// connect database
connectDB();

// parse and cors
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173',   
  credentials: true                  
}));
app.use(helmet())
app.use(morgan("dev"))
app.use(cookieParser());

// use routes
app.use("/api/auth", authRoutes);
app.use("/api/menus", menuRoutes)


//error handler
app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});