import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const CONNECTION_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://yemdaramony_db_user:c3kfKRaJ0XGrdPDl@cluster0.e0e0mtn.mongodb.net/?appName=Cluster0";

const connection = async () => {
  try {
    await mongoose.connect(CONNECTION_URI);
    console.log("DB paired!!");
  } catch (error) {
    console.log(error);
  }
};

export default connection;
