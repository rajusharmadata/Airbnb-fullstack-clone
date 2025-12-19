import express from "express";
import cors from "cors";
import userRoutes from "./routes/User";
import listingRoutes from "./routes/Listing";
import connectDB from "./config/db";
import dotenv from "dotenv";
dotenv.config({
    path: "../env"
});

const app = express();

app.use(cors());
app.use(express.json());

// Define a simple route for testing
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// db connection would be here
connectDB();

// Import user routes
app.use("/api/users", userRoutes);
app.use("/api/listings", listingRoutes);



export default app;
