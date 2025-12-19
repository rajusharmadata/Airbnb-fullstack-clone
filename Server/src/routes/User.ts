 // routes
 import express from "express";
import {registerUser, loginUser} from "../controllers/User.contrller";

    const router = express.Router();
    // Register route
    router.post("/register", registerUser);
    // Login route
    router.post("/login", loginUser);
    export default router;