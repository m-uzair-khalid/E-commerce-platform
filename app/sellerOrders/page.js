"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import DashboardNavbar from '@/components/DashboardNavbar'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Fragment } from 'react'
const page = () => {
    const [orders, setOrders] = useState([])
    const [openId, setOpenId] = useState(false)
    console.log("balbal", orders)
    const { data: session, status } = useSession()
    const router = useRouter();
    useEffect(() => {
        if (status === "unauthenticated" && !session) {
            router.push('/')
        }
    }, [status, router])

    useEffect(() => {
        const placedOrders = async () => {
            const res = await fetch('/api/order')
            const body = await res.json();
            setOrders(body);
        }
        placedOrders();
    }, [])
    // function to expand details
    const showDetails = (id) => {
        setOpenId(openId === id ? null : id)
    }
    return (
        <main className='flex '>
            <DashboardNavbar />
            <section className=' w-[80%]  overflow-y-auto h-screen scrollbar-thin scrollbar-thumb-[#39ad6a] scrollbar-track-[#00FF00]'>
                <div className='font-inter text-white'>
                    <ul className='flex gap-5 justify-center items-center my-6'>
                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-55 justify-center h-48 flex flex-col'>
                            <Image width={25} height={25} src="/shopping-cart.svg" alt="shopping cart svg icon" />
                            <h2 className='text-[#39ad6a]'>Total Orders</h2>
                            <p className='text-white font-bold text-2xl'>22000</p>
                        </li>
                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-55 justify-center h-48 flex flex-col'>
                            <Image width={25} height={25} src="/pending.svg" alt="order pending cart svg icon" />
                            <h2 className='text-[#39ad6a]'>Pending</h2>
                            <p className='text-white font-bold text-2xl'>2000</p>
                        </li>
                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-55 justify-center h-48 flex flex-col'>
                            <Image width={25} height={25} src="/shipped.svg" alt="order shipped cart svg icon" />
                            <h2 className='text-[#39ad6a]'>Shipped</h2>
                            <p className='text-white font-bold text-2xl'>2000</p>
                        </li>
                        <li className='bg-[#1e2a24] gap-3 rounded-2xl p-6 w-55 justify-center h-48 flex flex-col'>
                            <Image width={25} height={25} src="/cancelled.svg" alt="order cancelled cart svg icon" />
                            <h2 className='text-[#39ad6a]'>Cancelled</h2>
                            <p className='text-white font-bold text-2xl'>2000</p>
                        </li>
                    </ul>
                </div>
                <div>
                    <div className='rounded-2xl bg-[#1e2a24] p-3 mx-5'>
                        <ul className='flex bg-[#1e3127] rounded-xl w-fit m-5'>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>All</li>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>Processing</li>
                            <li className='rounded-xl p-2 px-3 text-[#247d50] cursor-pointer'>Shipped</li>
                        </ul>
                        <div className="w-full overflow-x-auto">
                            <table className="min-w-max text-white bg-[#1e2a24]">
                                <thead className="bg-[#15201b]">
                                    <tr className='bg-[#1e3127]'>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Order ID</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Customer</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Date</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Product</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Total Amount</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Status</th>
                                        <th className="text-[#247d50] px-4 py-2 text-left whitespace-nowrap">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders?.map((order) =>
                                        <Fragment key={order._id} >
                                            <tr className="hover:bg-[#24362e] transition">
                                                <td className="px-4 py-2 whitespace-nowrap max-w-27.5 truncate text-[#9ca3af]">{order.orderId}</td>
                                                <td className="px-4 py-2 whitespace-nowrap flex flex-col-reverse font-bold"><span className='text-[#39ad6a] text-[14px] font-normal'>{order.email}</span>{order.name}</td>
                                                <td className="px-4 py-2 whitespace-nowrap">
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-2 whitespace-nowrap text-center align-middle">
                                                    <div className="flex items-center gap-3 relative">
                                                        <img
                                                            className="w-10 h-10 object-cover rounded-md"
                                                            src={
                                                                order.orderItems[0]?.images?.[0] || "/default-profile-pic.jpg"
                                                            }
                                                            alt="product"
                                                        />
                                                        <span>{order.orderItems[0]?.title}</span>
                                                        <span className={`${order.orderItems.length > 1 ? 'block' : 'hidden'} absolute top-7 text-[13px] left-25 cursor-pointer hover:underline`}>+{order.orderItems.length - 1} more</span>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-2 whitespace-nowrap">${order.totalAmount}</td>
                                                <td className="px-4 py-2 text-green-400 font-semibold whitespace-nowrap">
                                                    pending
                                                </td>
                                                <td className="px-4 py-2 whitespace-nowrap">
                                                    <div className='gap-3 justify-center items-center flex'>
                                                        <button onClick={() => showDetails(order._id)} className='text-[#64748b] hover:text-[#39ad6a] text-[13px] cursor-pointer'>Show Details</button>
                                                        <button className='bg-[#39ad6a] rounded-lg p-0.5 px-2 text-white text-[13px] hover:bg-[#309e5e] cursor-pointer'>Update</button>
                                                    </div>
                                                </td>
                                            </tr>

                                            <tr className='transition-all duration-300 ease-in-out' >
                                                <td colSpan={7}>
                                                    <div className={`grid grid-cols-2 gap-6 w-full overflow-hidden transition-all duration-300 ease-in-out ${openId === order._id ? "max-h-150 opacity-100 py-4" : "max-h-0 opacity-0"
                                                        }`}>
                                                        <div className=''>
                                                            <h2 className="text-[#92a1b6] font-bold text-xl mb-5">Order Items</h2>
                                                            <ul className="flex flex-col gap-3 w-full ">
                                                                {order.orderItems.map((product) => (
                                                                    <Fragment key={product._id}>
                                                                        <li className="items-center flex justify-between bg-[#16241f] hover:bg-[#1b2f28] rounded-xl p-1 px-3">
                                                                            <div className="flex gap-3 items-center w-20 h-20">
                                                                                <img className='w-full h-full object-cover rounded-xl' width={70} height={70} src={product.images[0]} alt="product image"
                                                                                />
                                                                                <span>{product.title}</span>
                                                                            </div>

                                                                            <div>
                                                                                <p className="font-semibold text-lg">
                                                                                    ${product.price}.00
                                                                                </p>
                                                                                <p>Qty: {product.quantity}</p>
                                                                            </div>
                                                                        </li>
                                                                    </Fragment>
                                                                ))}
                                                            </ul>
                                                            <ul className='flex flex-col justify-center my-5 w-60'>
                                                                <li className='flex justify-between items-center text-[#64748b] text-md'>Subtotal <span>${order.totalAmount}.00</span></li>
                                                                <li className='flex justify-between items-center text-[#64748b] text-md'>Shipping <span>$0.00</span></li>
                                                                <hr className="border-[#113419] my-2 border-t-2" />
                                                                <li className='flex justify-between items-center text-[#39ad6a] font-bold text-md'>Total <span>${order.totalAmount}.00</span></li>
                                                            </ul>
                                                        </div>

                                                        
                                                        <div className='bg-[#1b3328] border border-[#2a4a3a] 
                                                         rounded-xl p-4 shadow-sm w-100'>
                                                            <h2 className="text-[#39ad6a] font-bold text-xl my-3">
                                                                Shipping Details
                                                            </h2>
                                                            <ul>
                                                                <li className='text-white font-semibold'><span className='text-[#92a1b6]'>Customer Name: </span>{order.name}</li>
                                                                <li className='text-[#39ad6a]'><span className='text-[#92a1b6]'>Address: </span>{order.address},{order.city},{order.province}</li>
                                                                <li className='text-[#39ad6a]'><span className='text-[#92a1b6]'>Phone Number: </span>{order.phone}</li>
                                                            </ul>
                                                        </div>

                                                    </div>
                                                </td>
                                            </tr>
                                        </Fragment>
                                    )}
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
