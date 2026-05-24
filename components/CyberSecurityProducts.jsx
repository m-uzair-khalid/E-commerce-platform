"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const CyberSecurityProducts = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const getProducts = async () => {
            try {
                const res = await fetch("/api/cybersecurity")
                const data = await res.json()
                setProducts(data)
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        getProducts()
    }, [])
    //skeleton loading
    const SkeletonCard = () => {
        return (
            <div className="animate-pulse rounded-2xl w-64 overflow-hidden bg-[#1f2a24] flex flex-col">
                <div className="w-full h-40 bg-gray-700"></div>

                <div className="p-3 flex flex-col gap-2">
                    <div className="h-5 bg-gray-700 rounded"></div>
                    <div className="h-6 w-20 bg-gray-700 rounded"></div>
                </div>

                <div className="flex justify-between px-4 mb-3">
                    <div className="h-3 w-16 bg-gray-700 rounded"></div>
                    <div className="h-3 w-16 bg-gray-700 rounded"></div>
                </div>

                <div className="flex gap-2 px-3 pb-3">
                    <div className="flex-1 h-8 bg-gray-700 rounded"></div>
                    <div className="flex-1 h-8 bg-gray-700 rounded"></div>
                </div>
            </div>
        )
    }
    return (
        <>
            {/* <h2 className='text-3xl font-semibold mx-8 text-white'>
                Cyber Security
            </h2> */}
            <ul className='flex my-8 m-4 p-4 gap-10 flex-wrap items-center'>
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    breakpoints={{
                        0: { slidesPerView: 1, spaceBetween: 10 },
                        480: { slidesPerView: 1.2, spaceBetween: 10 },
                        640: { slidesPerView: 2, spaceBetween: 15 },
                        768: { slidesPerView: 3, spaceBetween: 20 },
                        1024: { slidesPerView: 4, spaceBetween: 20 },
                    }}
                    spaceBetween={20}
                    pagination={{ clickable: true }}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    className="h-full w-full"
                >

                    {loading ? (

                        [...Array(8)].map((_, i) => (
                            <SwiperSlide key={i}>
                                <div className="animate-pulse rounded-2xl w-64 overflow-hidden bg-[#1f2a24] flex flex-col">

                                    <div className="w-full h-40 bg-gray-700"></div>

                                    <div className="p-3 flex flex-col gap-2">
                                        <div className="h-5 bg-gray-700 rounded"></div>
                                        <div className="h-6 w-20 bg-gray-700 rounded"></div>
                                    </div>

                                    <div className="flex justify-between px-4 mb-3">
                                        <div className="h-3 w-16 bg-gray-700 rounded"></div>
                                        <div className="h-3 w-16 bg-gray-700 rounded"></div>
                                    </div>

                                    <div className="flex gap-2 px-3 pb-3">
                                        <div className="flex-1 h-8 bg-gray-700 rounded"></div>
                                        <div className="flex-1 h-8 bg-gray-700 rounded"></div>
                                    </div>

                                </div>
                            </SwiperSlide>
                        ))

                    ) : products?.length > 0 ? (

                        products.map((item) => (
                            <SwiperSlide
                                key={item._id}
                                className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30"
                            >
                                <Link href={`/productsSlug/${item.slug}`}>
                                    <img
                                        className="w-full h-40 object-cover transition duration-500 ease-in-out hover:scale-105"
                                        src={item.images?.[0] || "/default-profile-pic.jpg"}
                                        alt={item.title}
                                    />

                                    <div className="p-3 flex flex-col gap-2">
                                        <h2 className="text-lg font-semibold">{item.title}</h2>
                                        <p className="text-2xl font-bold text-[#0df246] truncate">
                                            ${item.price}.00
                                        </p>
                                    </div>
                                </Link>

                                <ul className="flex gap-3 text-[#94a3b8] justify-between px-4 mb-3">
                                    <li className="text-sm font-extralight">{item.stock} in stock</li>
                                    <li className="text-sm font-extralight">{item.productCategory}</li>
                                </ul>

                                <div className="flex gap-2 px-3 pb-3">
                                    <button
                                        onClick={() => addToCart(item)}
                                        className="flex-1 bg-[#39ad6a] hover:bg-[#2f8f57] text-white text-sm py-2 rounded-lg transition"
                                    >
                                        Add to Cart
                                    </button>

                                    <Link
                                        href={`/productsSlug/${item.slug}`}
                                        className="flex-1 text-center border border-[#39ad6a] text-[#39ad6a] hover:bg-[#39ad6a] hover:text-white text-sm py-2 rounded-lg transition"
                                    >
                                        View
                                    </Link>
                                </div>
                            </SwiperSlide>
                        ))

                    ) : (

                        <div className="flex flex-col justify-center items-center w-150 m-auto gap-10">
                            <p className="text-gray-400 text-center font-semibold text-3xl">
                                You don't have any Products yet
                            </p>
                            <Image width={170} height={170} src="/noProduct.png" alt="no products svg" />
                        </div>

                    )}
                </Swiper>
            </ul>
        </>
    )
}

export default CyberSecurityProducts
