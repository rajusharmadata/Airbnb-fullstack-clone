// Listing controller
import { Request, Response } from "express";
import mongoose from "mongoose";
import Listing, { IListing } from "../models/Listing";
import { demoListings } from "../data/demoListings";  
// Create a new listing
export const createListing = async (req: Request, res: Response) => {
    try {
        const { title, description, price, image, location, country } = req.body;
        // Validate input
        if (!title || !description || !price || !image || !location || !country) {
            return res.status(400).json({ message: "Please enter all fields" });
        }
        const newListing: IListing = new Listing({
            title,
            description,
            price,
            image,
            location,
            country,

        });
        await newListing.save();
        res.status(201).json({ message: "Listing created successfully", listing: newListing });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
// get one listing by id 

export const getListingById = async (req: Request, res: Response) => {
    try {
        const listingId = req.params.id;
        if (mongoose.connection.readyState !== 1) {
            const demo = demoListings.find((l) => l._id === listingId);
            if (!demo) return res.status(404).json({ message: "Listing not found" });
            return res.json(demo);
        }
        const listing: IListing | null = await Listing.findById(listingId);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }   
        res.json(listing);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};


// Get all listings
export const getAllListings = async (req: Request, res: Response) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.json(demoListings);
        }
        const listings: IListing[] = await Listing.find();
        res.json(listings.length ? listings : demoListings);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
// test data for listing in json format
// export const getTestListings = (req: Request, res: Response) => {
//     const testListings = [
//         {   
//             title: "Cozy Apartment in New York",
//             description: "A cozy apartment in the heart of New York City.",
//             price: 150,
//             image: "https://example.com/image1.jpg",
//             location: "New York, NY",
//             country: "USA"
//         },
//         {
//             title: "Beachfront Villa in Miami",
//             description: "A luxurious villa with stunning ocean views.",
//             price: 300,
//             image: "https://example.com/image2.jpg",    
//             location: "Miami, FL",
//             country: "USA"
//         }
//     ];
//     res.json(testListings);
// }