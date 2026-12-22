// mongodb connection
import mongoose from "mongoose";
import config from "./_Config";
const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGODB_URL);
        console.log("MongoDB connected successfully");
    }   
    catch (error) {
        // Keep the API up: listing routes serve demo data until MongoDB is configured.
        console.error("MongoDB connection failed (demo listings will be served):", error instanceof Error ? error.message : error);
    }
};
export default connectDB;