import connectDB from "@/db/connectDB";
import Products from "@/models/Products";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import slugify from "slugify";
export async function POST(req) {
    const session = await getServerSession(authOptions);
    console.log("id: ", session.user.id)
    // console.log("uuid: ", uuidv7())
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const formData = await req.formData();
    const title = formData.get("title");
    const description = formData.get("description");
    const category = formData.get("category");
    const price = formData.get("price");
    const stock = formData.get("stock");
    const imageFiles = formData.getAll("images");
    let imagesUrls = [];

    if (imageFiles && imageFiles.length > 0) {
        for (const image of imageFiles) {
            if (image.size === 0) continue;

            const bytes = await image.arrayBuffer();
            const buffer = Buffer.from(bytes);

            const uploadResponse = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "Seller_Products" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(buffer);
            });

            imagesUrls.push(uploadResponse.secure_url);
        }
    }

    // Generate unique slug using _id
    const baseSlug = slugify(title)
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-6)}`
    //generate random product id
    function generateRandomId(length = 10) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
    const productId = generateRandomId(12)
    const newProduct = new Products({
        sellerId: session.user.id,
        productId,
        title,
        category,
        description,
        price,
        stock,
        images: imagesUrls,
        slug: uniqueSlug,
    })

    await newProduct.save()
    return NextResponse.json(
        { message: "Product added successfully!", error: false, success: true },

    );
}

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const Product = await Products.find({ sellerId: session.user.id }).lean();
    return NextResponse.json(Product);
}
export async function DELETE(req) {
    await connectDB();
    try {
        const { id } = await req.json()
        console.log(id)
        const expDel = await Products.deleteOne({ _id: id })
        console.log("del: ", expDel)
        return NextResponse.json({ success: true, message: "Product Deleted successfully!" })
    } catch (error) {
        return NextResponse.json({ success: false, message: error })
    }

}