// Write user model
import mongoose, { Schema, Document } from "mongoose";
// Why use Document: To get TypeScript type checking and autocompletion for Mongoose documents
// Define IUser interface for TypeScript
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}
const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true }, 
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
    { timestamps: true }
);
const User = mongoose.model<IUser>("User", UserSchema);
export default User;