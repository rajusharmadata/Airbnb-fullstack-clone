 import express from "express";
 import {createListing, getAllListings,getListingById} from "../controllers/Listing.controller";

    const router = express.Router();
    // Create listing route
    router.post("/create", createListing);
    // Get all listings route
    router.get("/", getAllListings);
    // get listing by id route
    router.get("/:id", getListingById);
    export default router;
