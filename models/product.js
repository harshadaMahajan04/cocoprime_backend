import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },       // Product name
  price: { type: Number, required: true },      // Price in INR or USD
  description: { type: String },                // Short description
  image: { type: String },                      // Image URL or path
  category: { type: String },                   // E.g., "Cocopeat Blocks"
  brand: { type: String },                      // Your brand name
  stock: { type: Number, default: 0 }           // Available stock
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
