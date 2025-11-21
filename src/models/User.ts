import mongoose from "mongoose";

// Define the schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true, // corrected 'require' to 'required'
    },
    fullname: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      // enum: ["google.com","apple.com"],
      unique: true, // corrected 'require' to 'required'
    },
    phone: {
      type: String,
      unique: true
    },
  },
  {
    timestamps: true,
  }
);

// Create the model
const User =
  mongoose.models.User || mongoose.model("User", userSchema);

// Export the model
export default User;