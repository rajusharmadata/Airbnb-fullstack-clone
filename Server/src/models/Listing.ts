// Listing model
import mongoose, { Schema, Document } from "mongoose";
// Define IListing interface for TypeScript
export interface IListing extends Document {
    title: string;
    description: string;
    price: number;
    image: string;
    location: string;
    country: string;
    createdAt: Date;
    updatedAt: Date;
}
const ListingSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, required: true },
        location: { type: String, required: true },
        country: { type: String, required: true },
    },
    { timestamps: true }
);
const Listing = mongoose.model<IListing>("Listing", ListingSchema);
export default Listing;
