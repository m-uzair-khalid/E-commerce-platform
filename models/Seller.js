import mongoose from "mongoose";
const { Schema, model } = mongoose;
const SellerSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    storeName: { type: String, required: true },
    businessType: { type: String, required: true },
    storeDescription: { type: String },
    phoneNumber: { type: Number, required: true },
    website: { type: String },
    address: { type: String },
    picture: { type: String },
})
export default mongoose.models.Seller || model("Seller", SellerSchema); 