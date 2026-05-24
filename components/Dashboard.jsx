"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import DashboardNavbar from './DashboardNavbar'
import { useRouter } from 'next/navigation'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useSession } from 'next-auth/react'
import Link from 'next/link'
const Dashboard = () => {
    const [seller, setSeller] = useState([])
    const [product, setProduct] = useState([])
    const [hover, setHover] = useState(false)
    const { data: session, status } = useSession()
    const router = useRouter();
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/Login')
        }
    }, [status, router])

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/seller")
                const data = await res.json()
                setSeller(data[0])

            } catch (error) {
                console.log(error)
            }
        }

        getData()
    }, [])
    useEffect(() => {
        const getProduct = async () => {
            try {
                const res = await fetch("/api/products")
                const data = await res.json()
                setProduct(data)
                
            } catch (error) {
                console.log(error)
            }
        }

        getProduct()
    }, [])
    return (
        <div>
            <main className='font-inter bg-black flex min-h-screen'>
               <DashboardNavbar/>
                <section className='w-full lg:w-[80%] overflow-y-auto h-screen scrollbar-thin scrollbar-thumb-[#39ad6a] scrollbar-track-[#00FF00]'>
                    <section className='flex  justify-center w-full h-125  bg-[#0f1010]'>
                        <div className='flex items-center w-[35%] '>
                            <div className='bg-black text-white border border-gray-600 hover:border hover:border-[#39ad6a] rounded-2xl transition duration-200 ease-in-out mx-0 lg:mx-10 py-10 w-100 h-auto flex justify-center items-center flex-col cursor-default  hover:shadow-xl hover:shadow-[#39ad6a]/30'>
                                <div className="w-35 h-35 relative flex mb-6 items-center justify-center">
                                    {/* Animated Ring */}
                                    <div className="avatar-ring-right"></div>
                                    <div className="avatar-ring-left"></div>

                                    {/* Profile Image */}
                                    <img
                                        className="rounded-full w-full h-full object-cover relative z-10"
                                        src={seller?.picture || "/default-profile-pic.svg"}
                                        alt="default profile pic svg icon"
                                    />

                                </div>


                                <h2 className='text-[23px] lg:text-[30px] font-bold text-center'>{seller?.storeName}</h2>
                                <ul className='flex gap-3'>
                                    <li>{seller?.address}</li>
                                    <li>since 2015</li>
                                </ul>
                            </div>
                        </div>
                        <div className=' w-[65%] hidden lg:flex justify-center items-center'>
                            <div className='w-145 h-97.5 rounded-2xl cursor-default transition duration-200 ease-in-out hover:border hover:border-[#39ad6a]  hover:shadow-xl hover:shadow-[#39ad6a]/30 p-5 flex flex-col gap-3 border border-gray-600 mx-5 '>
                                <h2 className='text-[#39ad6a] text-4xl font-semibold w-100 '>About seller</h2>
                                <p className='text-[18px] text-[#888888] mx-7 wrap-break-word'></p>

                            </div>
                        </div>
                    </section>
                    <section className='my-20'>
                        <div className='flex justify-center lg:justify-between m-5 mx-7'>
                            <h2 className='text-[#39ad6a] text-3xl lg:text-4xl font-bold'>Your Products</h2>
                            <Link className='lg:block hidden' href={'/UserInfo/products'}>
                                <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={`bg-black border-[1.5px] border-[#39ad6a] text-[#39ad6a] text-[16px] p-3 px-4 font-semibold rounded-2xl cursor-pointer transition-all duration-150 ease-in hover:bg-[#39ad6a] hover:text-black flex gap-2 justify-center items-center`}><span><Image className='object-contain' width={25} height={25} src={hover ? "/plus.svg" : "green-add.svg"} alt="add-product icon" /></span>Add new Product</button>
                            </Link>
                        </div>
                        <ul className='flex my-8 m-4 p-4 gap-10 flex-wrap justify-center items-center'>
                            {product?.length > 0 ? (
                                product.map((item) => (
                                    <li
                                        key={item._id}
                                        className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30"
                                    >
                                        <img
                                            className="w-full h-40 object-cover transition duration-500 ease-in-out hover:scale-107"
                                            src={item.images?.[0] || "/default-profile-pic.jpg"}
                                            alt={item.title}
                                        />

                                        <div className="p-3 flex flex-col gap-2">
                                            <h2 className="text-lg font-semibold">{item.title}</h2>

                                            <p className="text-2xl font-bold text-[#0df246] truncate">
                                                ${item.price}.00
                                            </p>
                                        </div>
                                        <ul className='flex gap-3 text-[#94a3b8] justify-between px-4 mb-2'>
                                            <li className='text-sm font-extralight'>{item.stock} in stock</li>
                                            <li className='text-sm font-extralight'>{item.productCategory}</li>
                                        </ul>
                                    </li>
                                ))
                            ) : (
                                <div className='flex flex-col justify-center items-center w-150 m-auto gap-10'>
                                    <p className="text-gray-400 text-center font-semibold text-3xl">You don't have any Products yet</p>
                                    <Image width={170} height={170} src="/noProduct.png" alt="no products svg" />
                                </div>
                            )}
                        </ul>

                    </section>
                </section>
            </main>
        </div>
    )
}

export default Dashboard
