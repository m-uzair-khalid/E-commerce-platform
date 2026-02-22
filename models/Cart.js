import mongoose from "mongoose";
const { Schema, model } = mongoose;
const CartSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    stock: {
        type: Number,
        default: 0,
    },
    images: [String], // array of image URLs
}, { timestamps: true }
);

export default mongoose.models.Cart || model("Cart", CartSchema); 