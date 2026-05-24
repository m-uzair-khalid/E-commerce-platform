import React from 'react'
import SellerProfile from '@/components/SellerProfile';
import connectDB from '@/db/connectDB';
import Seller from '@/models/Seller';
import Products from '@/models/Products';

import { notFound } from "next/navigation"
const page = async ({ params }) => {
  const { seller } = await params;
  console.log(seller)
    await connectDB()
    const u = await Seller.findOne({ storeName: seller }).lean()
    console.log("u:",u)
    const sellerData = JSON.parse(JSON.stringify(u))
    console.log("sellerData",sellerData)
    if (!u) {
      return notFound()
    }
  //find Products of the seller
  await connectDB();
  const product =await Products.find({SellerId: sellerData.userId}).lean()
  console.log("products: ",product)
  const ProductData = JSON.parse(JSON.stringify(product))
  console.log("ProductData:",ProductData)
  return (
    <div>
      <SellerProfile sellerDetails = {sellerData} productDetails = {ProductData}/>
    </div>
  )
}

export default page
