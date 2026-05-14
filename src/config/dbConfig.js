import mongoose from "mongoose";

export const connectToMongodb = async function () {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connection successfull");
  } catch (error) {
    console.log("DB connection fail", error);
    process.exit(1);
  }
};
