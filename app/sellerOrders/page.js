"use client"
import React, { useState, useEffect, Fragment } from 'react'
import DashboardNavbar from '@/components/DashboardNavbar'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const page = () => {

    const [orders, setOrders] = useState([])
    const [openId, setOpenId] = useState(null)

    const { data: session, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === "unauthenticated" && !session) {
            router.push('/')
        }
    }, [status, router])

    useEffect(() => {
        const placedOrders = async () => {
            const res = await fetch('/api/order')
            const body = await res.json()
            setOrders(body)
        }
        placedOrders()
    }, [])

    const showDetails = (id) => {
        setOpenId(openId === id ? null : id)
    }

    return (
        <main className="flex flex-col lg:flex-row">

            <DashboardNavbar />

            <section className="w-full lg:w-[80%] overflow-y-auto h-screen scrollbar-thin scrollbar-thumb-[#39ad6a] scrollbar-track-[#00FF00]">

                {/* STATS */}
                <div className='font-inter text-white'>
                    <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-6 px-4'>

                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-full h-40 flex flex-col justify-center'>
                            <Image width={25} height={25} src="/shopping-cart.svg" alt="icon" />
                            <h2 className='text-[#39ad6a]'>Total Orders</h2>
                            <p className='font-bold text-2xl'>22000</p>
                        </li>

                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-full h-40 flex flex-col justify-center'>
                            <Image width={25} height={25} src="/pending.svg" alt="icon" />
                            <h2 className='text-[#39ad6a]'>Pending</h2>
                            <p className='font-bold text-2xl'>2000</p>
                        </li>

                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-full h-40 flex flex-col justify-center'>
                            <Image width={25} height={25} src="/shipped.svg" alt="icon" />
                            <h2 className='text-[#39ad6a]'>Shipped</h2>
                            <p className='font-bold text-2xl'>2000</p>
                        </li>

                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-full h-40 flex flex-col justify-center'>
                            <Image width={25} height={25} src="/cancelled.svg" alt="icon" />
                            <h2 className='text-[#39ad6a]'>Cancelled</h2>
                            <p className='font-bold text-2xl'>2000</p>
                        </li>
                    </ul>
                </div>


                {/* TABLE */}
                <div>
                    <div className='rounded-2xl bg-[#1e2a24] p-3 mx-3 lg:mx-5'>

                        {/* FILTER */}
                        <ul className='flex bg-[#1e3127] rounded-xl w-fit m-5 text-sm'>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>All</li>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>Processing</li>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>Shipped</li>
                        </ul>

                        {/* TABLE WRAPPER */}
                        <div className="w-full overflow-x-auto">

                            <table className="min-w-[900px] text-white bg-[#1e2a24]">

                                <thead className="bg-[#15201b]">
                                    <tr className='bg-[#1e3127]'>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Order ID</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Customer</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Date</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Product</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Total Amount</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Status</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {orders?.map((order) => (

                                        <Fragment key={order._id}>

                                            {/* ROW */}
                                            <tr className="hover:bg-[#24362e] transition">

                                                <td className="px-4 py-2 text-[#9ca3af] truncate max-w-[120px]">
                                                    {order.orderId}
                                                </td>

                                                <td className="px-4 py-2 flex flex-col-reverse font-bold">
                                                    <span className='text-[#39ad6a] text-[13px] font-normal'>
                                                        {order.email}
                                                    </span>
                                                    {order.name}
                                                </td>

                                                <td className="px-4 py-2">
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </td>

                                                <td className="px-4 py-2">

                                                    <div className="flex items-center gap-3 relative min-w-[200px]">

                                                        <img
                                                            className="w-10 h-10 object-cover rounded-md"
                                                            src={order.orderItems[0]?.images?.[0] || "/default-profile-pic.jpg"}
                                                            alt="product"
                                                        />

                                                        <span>
                                                            {order.orderItems[0]?.title}
                                                        </span>

                                                        {order.orderItems.length > 1 && (
                                                            <span className="absolute top-7 text-[13px] left-24 cursor-pointer hover:underline">
                                                                +{order.orderItems.length - 1} more
                                                            </span>
                                                        )}

                                                    </div>

                                                </td>

                                                <td className="px-4 py-2">
                                                    ${order.totalAmount}
                                                </td>

                                                <td className="px-4 py-2 text-green-400 font-semibold">
                                                    pending
                                                </td>

                                                <td className="px-4 py-2">

                                                    <div className='flex gap-3 text-sm'>

                                                        <button
                                                            onClick={() => showDetails(order._id)}
                                                            className='text-[#64748b] hover:text-[#39ad6a]'
                                                        >
                                                            Show Details
                                                        </button>

                                                        <button className='bg-[#39ad6a] rounded-lg px-2 py-1 text-white hover:bg-[#309e5e]'>
                                                            Update
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>


                                            {/* EXPANDABLE DETAILS */}

                                            <tr>
                                                <td colSpan={7}>

                                                    <div
                                                        className={`grid grid-cols-1 lg:grid-cols-2 gap-6 w-full overflow-hidden transition-all duration-300 ease-in-out
                                                        ${openId === order._id ? "max-h-[900px] opacity-100 py-4" : "max-h-0 opacity-0"}`}
                                                    >

                                                        {/* ORDER ITEMS */}

                                                        <div>

                                                            <h2 className="text-[#92a1b6] font-bold text-xl mb-5">
                                                                Order Items
                                                            </h2>

                                                            <ul className="flex flex-col gap-3 w-full">

                                                                {order.orderItems.map((product) => (

                                                                    <li
                                                                        key={product._id}
                                                                        className="flex justify-between items-center bg-[#16241f] hover:bg-[#1b2f28] rounded-xl p-3"
                                                                    >

                                                                        <div className="flex gap-3 items-center">

                                                                            <img
                                                                                className='w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl'
                                                                                src={product.images[0]}
                                                                                alt="product"
                                                                            />

                                                                            <span>{product.title}</span>

                                                                        </div>

                                                                        <div className='text-right'>
                                                                            <p className="font-semibold text-lg">
                                                                                ${product.price}.00
                                                                            </p>
                                                                            <p>Qty: {product.quantity}</p>
                                                                        </div>

                                                                    </li>

                                                                ))}

                                                            </ul>


                                                            {/* TOTAL */}

                                                            <ul className='flex flex-col my-5 w-full sm:w-60'>

                                                                <li className='flex justify-between text-[#64748b]'>
                                                                    Subtotal
                                                                    <span>${order.totalAmount}.00</span>
                                                                </li>

                                                                <li className='flex justify-between text-[#64748b]'>
                                                                    Shipping
                                                                    <span>$0.00</span>
                                                                </li>

                                                                <hr className="border-[#113419] my-2 border-t-2" />

                                                                <li className='flex justify-between text-[#39ad6a] font-bold'>
                                                                    Total
                                                                    <span>${order.totalAmount}.00</span>
                                                                </li>

                                                            </ul>

                                                        </div>


                                                        {/* SHIPPING */}

                                                        <div className='bg-[#1b3328] border border-[#2a4a3a] rounded-xl p-4 shadow-sm w-full lg:max-w-md'>

                                                            <h2 className="text-[#39ad6a] font-bold text-xl mb-3">
                                                                Shipping Details
                                                            </h2>

                                                            <ul className='space-y-2'>

                                                                <li className='font-semibold'>
                                                                    <span className='text-[#92a1b6]'>Customer Name: </span>
                                                                    {order.name}
                                                                </li>

                                                                <li className='text-[#39ad6a]'>
                                                                    <span className='text-[#92a1b6]'>Address: </span>
                                                                    {order.address},{order.city},{order.province}
                                                                </li>

                                                                <li className='text-[#39ad6a]'>
                                                                    <span className='text-[#92a1b6]'>Phone: </span>
                                                                    {order.phone}
                                                                </li>

                                                            </ul>

                                                        </div>

                                                    </div>

                                                </td>
                                            </tr>

                                        </Fragment>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>
                </div>

            </section>

        </main>
    )
}

export default page