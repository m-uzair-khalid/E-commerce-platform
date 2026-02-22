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
    useEffect(() => {
        const getProducts = async () => {
            try {
                const res = await fetch("/api/cybersecurity")
                const data = await res.json()
                setProducts(data)
            } catch (error) {
                console.log(error)
            }
        }

        getProducts()
    }, [])
    return (
        <>
            <h2 className='text-3xl font-semibold mx-8 text-white'>
                Cyber Security
            </h2>
            <ul className='flex my-8 m-4 p-4 gap-10 flex-wrap items-center'>
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    slidesPerView={4}   
                    spaceBetween={20}
                    pagination={{ clickable: true }}
                    loop={true}
                    autoplay={{
                        delay: 3000, 
                        disableOnInteraction: false, 
                    }}
                    className="h-full w-full"
                >

                    {products?.length > 0 ? (
                        products.map((item) => (
                            <SwiperSlide key={item._id} className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30">
                                <Link href={`/productsSlug/${item.slug}`}>
                                    <img
                                        className="w-full h-40 object-cover transition duration-500 ease-in-out hover:scale-107"
                                        src={
                                            Array.isArray(item.images)
                                                ? item.images[0]
                                                : item.images || "/default-profile-pic.jpg"
                                        }
                                        alt={item.title}
                                    />

                                    <div className="p-3 flex flex-col gap-2">
                                        <h2 className="text-lg font-semibold">{item.title}</h2>
                                        <p className="text-2xl font-bold text-[#0df246] truncate">
                                            ${item.price}.00
                                        </p>
                                    </div>

                                    <ul className="flex gap-3 text-[#94a3b8] justify-between px-4 mb-2">
                                        <li className="text-sm font-extralight">{item.stock} in stock</li>
                                        <li className="text-sm font-extralight">{item.productCateg}</li>
                                    </ul>
                                </Link>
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
