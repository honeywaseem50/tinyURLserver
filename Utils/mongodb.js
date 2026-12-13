 import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const ConnectMongoDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.log("MongoDB Connection Error:", err);
  }
};