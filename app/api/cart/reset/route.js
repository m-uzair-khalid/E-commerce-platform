import connectDB from "@/db/connectDB";
import Cart from "@/models/Cart";
import { NextResponse } from "next/server";
export async function DELETE(req) {
    await connectDB();
    const body = await req.json();
    const delProduct = await Cart.deleteMany({ userId: body })
    return NextResponse.json({ error: false, success: true, message: "Cart has been reset successfully!" })
}