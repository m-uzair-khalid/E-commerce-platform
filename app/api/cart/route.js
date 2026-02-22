import connectDB from "@/db/connectDB";
import Cart from "@/models/Cart";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
export async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized", error: true, success: false });
    }
    await connectDB();
    //check if product already in the cart
    const data = await req.json();
    const existingProduct = await Cart.findOne({
        userId: session.user.id,
        productId: data.productId,
    });

    if (existingProduct) {
        existingProduct.quantity += 1;
        await existingProduct.save();

        return NextResponse.json({
            success: true,
            message: "Cart quantity updated"
        });
    }
    console.log("data: ", data)
    //check if product already exists in cart
    const newCartData = new Cart({
        userId: session.user.id,
        productId: data.productId,
        sellerId: data.sellerId,
        title: data.title,
        description: data.description,
        price: data.price,
        category: data.category,
        images: data.images,
        stock: data.stock,
        quantity: data.quantity || 1,
    });
    await newCartData.save()
    return NextResponse.json({ success: true, error: false, message: "Product added to cart" })
}
export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized", error: true, success: false });
    }
    await connectDB();
    const getCartData = await Cart.find({ userId: session.user.id }).lean();
    // console.log("cart data sending to frontend: ", getCartData)
    return NextResponse.json(getCartData)
}
export async function DELETE(req) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized", error: true, success: false });
    }
    await connectDB();
    const body = await req.json();
    const delProduct = await Cart.findOneAndDelete({ productId: body.productId })
    return NextResponse.json({ error: false, success: true, message: "product deleted from cart successfully!" })
}