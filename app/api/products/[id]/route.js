import { NextResponse } from "next/server"
import connectDB from "@/db/connectDB"
import Products from "@/models/Products"
import slugify from "slugify";
export async function GET(req, { params }) {
    await connectDB()
    try {
        const { id } = await params

        const product = await Products.findOne({ slug: id })
        console.log(product)

        if (!product) {
            return NextResponse.json(
                { success: false, message: "Product not found" },
                { status: 404 }
            )
        }
        return NextResponse.json({
            success: true,
            product
        })

    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        )
    }
}
export async function PUT(req, { params }) {
    await connectDB()

    try {
        const { id } = await params
        const body = await req.json()
        const baseSlug = slugify(body.title)
        const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-6)}`
        const updatedProduct = await Products.findOneAndUpdate(
            { slug: id },
            {
                ...body, slug: uniqueSlug
            },
            { new: true }
        )
        return NextResponse.json({
            success: true,
            product: updatedProduct
        })

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message
        })
    }
}

