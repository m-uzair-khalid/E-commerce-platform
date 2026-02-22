import mongoose from "mongoose";
const { Schema, model } = mongoose;
const ProductSchema = new Schema({
    slug: {
        type: String,
        required: true,
        unique: true
    },
    sellerId: {
        type: Schema.Types.ObjectId,
        ref: "Seller",
        required: true,
    },
    productId: {
        type: String,
        required: true,
    },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    stock: {
        type: Number,
        default: 0,
    },
    quantity: { type: Number, required: true },
    images: [String], // array of image URLs
}, { timestamps: true }
);

export default mongoose.models.Product || model("Product", ProductSchema); 