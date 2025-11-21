import mongoose from "mongoose";

// Define the schema
const productSchema = new mongoose.Schema({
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
const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

// Export the model
export default Product;
