import mongoose from "mongoose";

// Define the schema
const userSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // corrected 'require' to 'required'
  },
  price: {
    type: Number,
    required: true, // corrected 'require' to 'required'
  },
  category: {
    type: String,
    required: true, // corrected 'require' to 'required'
  },
});

// Create the model
const User = mongoose.models.User || mongoose.model("User", userSchema);

// Export the model
export default User;
