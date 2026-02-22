import Products from "@/models/Products";
import connectDB from "@/db/connectDB";
import { NextResponse } from "next/server";
export async function GET() {
    await connectDB();
    const Product = await Products.find({category: "Cybersecurity"}).lean();
    return NextResponse.json(Product);
}