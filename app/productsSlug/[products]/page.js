import Products from '@/models/Products'
import ProductDetails from '@/components/ProductDetails'
import connectDB from '@/db/connectDB'
import { notFound } from 'next/navigation'
const Page = async ({ params }) => {
    await connectDB()
    const { products } = await params
    const p = await Products.findOne({ slug: products }).lean()
    const productDetails = JSON.parse(JSON.stringify(p))
    console.log("hehe",productDetails)
    if (!products) {
        notFound()
    }
    return (
        <div>
            <ProductDetails productDetails={productDetails} />
        </div>
    )
}
export default Page
