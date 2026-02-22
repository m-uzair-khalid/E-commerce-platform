import Seller from "@/models/Seller";
import connectDB from "@/db/connectDB";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";
export async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const formData = await req.formData();
    const storeName = formData.get("storeName");
    const businessType = formData.get("businessType");
    const description = formData.get("description");
    const phone = formData.get("phone");
    const address = formData.get("address");
    const website = formData.get("website");
    const picture = formData.get("picture");
    let imageUrl = null;

    if (picture && picture.size > 0) {

        // Convert file to buffer
        const bytes = await picture.arrayBuffer();
        const buffer = Buffer.from(bytes);
        // Upload to Cloudinary
        const uploadResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "seller_profiles" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(buffer);
        });

        imageUrl = uploadResponse.secure_url;
    }
    const newSeller = new Seller({
        userId: session.user.id,
        storeName: storeName,
        businessType: businessType,
        storeDescription: description,
        phoneNumber: phone,
        address: address,
        website: website,
        picture: imageUrl,
    })
    await newSeller.save();
    return NextResponse.json(
        { message: "Seller account generated successfully!", error: false, success: true },
    );
}
export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const seller = await Seller.find({ userId: session.user.id }).lean();
    return NextResponse.json(seller);
}
export async function PUT(req) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const formData = await req.formData();

    const storeName = formData.get("storeName");
    const businessType = formData.get("businessType");
    const description = formData.get("description");
    const phone = formData.get("phone");
    const address = formData.get("address");
    const website = formData.get("website");
    const picture = formData.get("picture");

    let imageUrl = null;

    // If new picture uploaded
    if (picture && picture.size > 0) {
        const bytes = await picture.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "seller_profiles" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(buffer);
        });

        imageUrl = uploadResponse.secure_url;
    }

    const updateData = {
        storeName,
        businessType,
        storeDescription: description,
        phoneNumber: phone,
        address,
        website,
    };

    // Only update picture if new one uploaded
    if (imageUrl) {
        updateData.picture = imageUrl;
    }

    const updatedSeller = await Seller.findOneAndUpdate(
        { userId: session.user.id },
        updateData,
        { new: true }
    );

    return NextResponse.json({
        success: true,
        error: false,
        message: "Seller data updated successfully",
        updatedSeller,
    });
}
