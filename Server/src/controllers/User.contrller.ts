 // write user controller
import { Request, Response } from "express";
import User, { IUser } from "../models/User.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config/_Config";
// Register a new user
export const registerUser = async (req: Request, res: Response) => {
  try { 
    const { name, email, password } = req.body;
    // validity
    if(!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }
    // Check if user already exists
    const existingUser: IUser | null = await User.findOne({ email });           
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // Create new user
    const newUser: IUser = new User({
      name,
      email,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  } 
};
// Login user
export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        // Check if user exists
        const user: IUser | null = await
            User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }   
        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        // Create and sign JWT
        const payload = {
            user: {
                id: user.email,
            },
        };
        const token = jwt.sign(payload, config.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token });
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
