import mongoose from "mongoose";
const { Schema, model } = mongoose;
const OrderSchema = new Schema({
    orderId: { type: String, required: true },
    userId: {
        type: Schema.Types.ObjectId,
    },
    sellerId: {
        type: Schema.Types.ObjectId,
        required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true },
    phone: { type: Number, required: true },
    orderItems: [
        {
            title: { type: String, required: true },
            category: { type: String, required: true },
            description: { type: String, required: true },
            price: { type: Number, required: true },
            quantity: { type: Number, required: true },
            images: [String],
        }
    ],
    totalAmount: {
        type: Number,
        required: true
    }
}, { timestamps: true }
)
export default mongoose.models.Order || model("Order", OrderSchema); 