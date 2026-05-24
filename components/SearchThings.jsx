"use client"
import React from 'react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
const SearchThings = ({ search, category }) => {
    const searchParams = useSearchParams()
    const searchQuery = searchParams.get("search")
    console.log("search: ", searchQuery)
    const [productData, setProductData] = useState([])
    useEffect(() => {
        setProductData(category)
    }, [])
    return (
        <div className='text-white'>
            <ul className='flex my-8 m-4 p-4 gap-10 flex-wrap  items-center'>
                {productData?.length > 0 ? (
                    productData.map((item) => (
                        
                        <li key={item._id} className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30">
                            <Link href={`/productsSlug/${item.slug}`}>
                                <img
                                    className="w-full h-40 object-cover transition duration-500 ease-in-out hover:scale-107"
                                    src={item.images?.[0] || "/default-profile-pic.jpg"}
                                    alt={item.title} />

                                <div className="p-3 flex flex-col gap-2">
                                    <h2 className="text-lg font-semibold">{item.title}</h2>
                                    <p className="text-2xl font-bold text-[#0df246] truncate">
                                        ${item.price}.00
                                    </p>
                                </div>

                                <ul className="flex gap-3 text-[#94a3b8] justify-between px-4 mb-2">
                                    <li className="text-sm font-extralight">{item.stock} in stock</li>
                                    <li className="text-sm font-extralight">{item.productCategory}</li>
                                </ul>
                            </Link>
                        </li>
                    ))
                ) : (
                    <div className="flex flex-col justify-center items-center w-150 m-auto gap-10">
                        No results found
                    </div>
                )}


            </ul>
        </div>
    )
}

export default SearchThings
