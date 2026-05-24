import React from 'react'
import SearchThings from '@/components/SearchThings'
import connectDB from '@/db/connectDB'
import Products from '@/models/Products'
const page = async ({ params }) => {
    const { searchName } = await params
    await connectDB();
    const product = await Products.find({ category: searchName }).lean()
    const parsedProduct = JSON.parse(JSON.stringify(product));
    return (
        <div>
            <SearchThings search={searchName} category={parsedProduct} />
        </div>
    )
}

export default page
