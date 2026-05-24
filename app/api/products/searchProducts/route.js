import connectDB from "@/db/connectDB";
import Products from "@/models/Products";
import { NextResponse } from "next/server";
export async function GET() {
    await connectDB();
    const productsLean = await Products.find().lean();
    return NextResponse.json(productsLean)
}