"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import emailjs from '@emailjs/browser'
import { useSession } from 'next-auth/react'
const page = () => {
    const { data: session, status } = useSession()
    const [hover, setHover] = useState(false)
    const [cartDataBackend, setCartDataBackend] = useState([])
    const [cartDataLocal, setCartDataLocal] = useState([])
    const [totalPrice, setTotalPrice] = useState('')
    const cart = session ? cartDataBackend : cartDataLocal
    const [form, setForm] = useState({ name: "", email: "", address: "", city: "", province: "", phone: "" })
    //format cart to send from email js
    const formatCartForEmail = () => {
        return cart.map(item =>
            `${item.title} x${item.quantity || 1} - $${item.price}`
        ).join("\n")
    }
    //get cart items for logged in users
    useEffect(() => {
        if (!session) return
        const getData = async () => {
            const res = await fetch('/api/cart')
            const body = await res.json();
            setCartDataBackend(body)
        }
        getData()
    }, [session])
    //get cart items for non logged in users 
    useEffect(() => {
        if (session) return
        const getData = () => {
            const cart = JSON.parse(localStorage.getItem('cart'))
            setCartDataLocal(cart || [])
        }
        getData();
    }, [session])
    //handle change
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    //calculate total amount
    useEffect(() => {
        const cart = session ? cartDataBackend : cartDataLocal
        const totalPrice = cart?.reduce((total, item) => {
            return total + (Number(item.price) * Number(item.quantity || 1))
        }, 0)
        setTotalPrice(totalPrice)
    }, [session, cartDataBackend, cartDataLocal])
    //function to send data to backend to save in mongo db for both logged in and non logged in users
    const handleSubmit = async () => {
        if (session) {
            try {
                if (!form.name || !form.email || !form.address || !form.city || !form.province || !form.phone) {
                    toast.error("Please fill the form!")
                    return
                }
                const res = await fetch('/api/order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ form, cartDataBackend })
                })
                const data = await res.json();
                if (data.success) {

                    await resetCartBackend(cartDataBackend[0].userId)
                    setForm({ name: "", email: "", address: "", city: "", province: "", phone: "" })
                    toast.success("Your Order is placed!", {
                        position: "bottom-right",
                        theme: "dark",
                        transition: Bounce,
                    });
                }
                const cart = await fetch('/api/cart')
                const body = await cart.json();
                setCartDataBackend(body)

            } catch (error) {
                console.log(error)
                alert('something went wrong!')
            }
        }
        else {
            try {
                const res = await fetch('/api/order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ form, cartDataLocal })
                })
                const data = await res.json();
                if (data.success) {
                    setForm({ name: "", email: "", address: "", city: "", province: "", phone: "" })
                    // setCartDataLocal([])
                    toast.success("Your Order is placed!", {
                        position: "bottom-right",
                        theme: "dark",
                        transition: Bounce,
                    });
                }
            } catch (error) {
                console.log(error)
                alert('something went wrong!')
            }
        }

    }
    // reset cart for logged in users
    const resetCartBackend = async (userId) => {
        if (!session) return
        await fetch('/api/cart/reset', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userId)
        })
    }
    // reset cart for non logged in users
    const resetCartLocalStorage = async () => {
        if (session) return
        localStorage.removeItem('cart')
    }
    return (

        <main className='font-inter flex-col lg:flex-row flex bg-black'>
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <section className=' w-full lg:w-[65%] '>
                <div className='bg-black p-3 px-6'>
                    <h1 className='text-white text-2xl font-bold my-4'><span className='p-1 px-4 rounded-xl bg-[#14220a] text-[#39ad6a]'>1</span> Shipping Address</h1>
                    <form className='bg-[#101010] p-0 lg:p-5 rounded-2xl border border-[#2a2a2a]'>
                        <div className='flex-col lg:flex-row flex lg:items-center gap-4 py-2.5'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-[#cbd5e1]'>
                                    Full Name
                                </label>
                                <input onChange={handleChange} value={form.name || ""} name='name' className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 rounded-xl bg-[#1a1a1a]' placeholder='Enter Full Name' type="text" />
                            </div>
                            <div className='flex-col flex gap-2'>

                                <label className='text-[#cbd5e1]'>
                                    Email Address
                                </label>
                                <input onChange={handleChange} value={form.email || ""} name='email' className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 rounded-xl bg-[#1a1a1a]' placeholder='Enter Email Address' type="text" />
                            </div>
                        </div>
                        <div className='flex-col flex gap-2 py-2.5'>
                            <label className='text-[#cbd5e1]'>
                                Street Address
                            </label>
                            <input onChange={handleChange} value={form.address || ""} name='address' className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 rounded-xl bg-[#1a1a1a]' placeholder='Enter Street Address' type="text" />
                        </div>
                        <div className='flex-col lg:flex-row flex lg:items-center gap-4 py-2.5'>

                            <div className='flex-col flex gap-2 justify-center'>
                                <label className='text-[#cbd5e1]'>
                                    City
                                </label>
                                <input onChange={handleChange} value={form.city || ""} name='city' className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 w-auto lg:w-41 rounded-xl bg-[#1a1a1a]' placeholder='Enter City' type="text" />
                            </div>
                            <div className='flex-col flex gap-2'>
                                <label className='text-[#cbd5e1]'>
                                    Province
                                </label>
                                <select
                                    name="province"
                                    required
                                    value={form.province}
                                    onChange={handleChange}
                                    className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 w-auto rounded-xl bg-[#1a1a1a]'
                                >
                                    <option value="">Select province</option>
                                    <option value="Punjab">Punjab</option>
                                    <option value="Kpk">Kpk</option>
                                    <option value="Balochistan">Balochistan</option>
                                    <option value="Sindh">Sindh</option>
                                </select>
                            </div>
                            <div className='flex-col  flex gap-2'>
                                <label className='text-[#cbd5e1]'>
                                    Phone Number
                                </label>
                                <input onChange={handleChange} value={form.phone || ""} name='phone' className='text-white focus:ring-[#39ad6a] focus:outline-none focus:ring-1 outline-[#39ad6a] p-3 w-auto rounded-xl bg-[#1a1a1a]' type="text" placeholder='Enter Phone number' />
                            </div>
                        </div>
                    </form>
                </div>
                <div className='p-3 px-6'>
                    <h1 className='text-white text-2xl font-bold my-4'><span className='p-1 px-4 rounded-xl bg-[#14220a] text-[#39ad6a]'>2</span> Payment Method</h1>
                    <div className='flex gap-4'>
                        <button className='border-2 border-[#2a2a2a] text-[#cbd5e1] bg-[#1a1a1a] rounded-xl p-3 w-75 hover:text-white hover:border-2 hover:border-[#438614] cursor-pointer'>Cash On Delivery</button>
                        <button className='border-2 border-[#2a2a2a] text-[#cbd5e1] bg-[#1a1a1a] rounded-xl p-3 w-75 hover:text-white hover:border-2 hover:border-[#438614] cursor-pointer'>Jazz Cash</button>
                        <button className='border-2 border-[#2a2a2a] text-[#cbd5e1] bg-[#1a1a1a] rounded-xl p-3 w-75 hover:text-white hover:border-2 hover:border-[#438614] cursor-pointer gap-2'>Easy Paisa</button>
                    </div>
                </div>
            </section>
            <section className='w-full lg:w-[35%]'>
                <Link href={'/cart'}>
                    <div className='flex justify-end mx-5 m-2 '>
                        <button className='text-[#39ad6a] flex gap-2 items-center justify-center cursor-pointer'><span><Image width={20} height={20} src="/green-left-arrow.svg" alt="green left side arrow svg" /></span> Back to Cart</button>
                    </div>
                </Link>
                <div className='bg-[#1a1a1a] rounded-2xl p-3 m-6'>
                    <h2 className='text-white font-bold text-2xl'>Order Summary</h2>
                    <ul className='flex flex-col gap-5 py-10'>
                        {cart?.length !== 0 ? cart?.map((item) => {
                            return <li key={item.productId} className='flex gap-3'>
                                <div className='w-20 h-20 rounded-xl'>
                                    <img className='object-cover w-full h-full rounded-xl' src={
                                        Array.isArray(item.images)
                                            ? item.images[0]
                                            : item.images || "/default-profile-pic.jpg"
                                    } alt="cart Product images" />
                                </div>
                                <div>
                                    <h3 className='text-white'>{item.title}</h3>
                                    <p className='text-[#cbd5e1] text-[14px]'>details</p>
                                    <p className='text-[#39ad6a] font-bold'>${item.price}.00</p>
                                </div>
                            </li>
                        }) : <span className='text-white text-center font-bold'>Nothing in the cart yet!</span>
                        }
                    </ul>
                    <ul className='bg-[#1f1f1f] flex flex-col gap-3 py-7'>
                        <li className='text-white flex justify-between mx-4'>
                            <span className='text-[#cbd5e1]'>Subtotal</span>
                            ${totalPrice}.00
                        </li>
                        <li className='text-[#39ad6a] flex justify-between mx-4'>
                            <span className='text-[#cbd5e1]'>Shipping</span>
                            Free
                        </li>
                        <li className='flex justify-between text-white mx-4'>
                            <span className='text-[#cbd5e1]'>Estimated Tax</span>
                            $1.92
                        </li>
                        <hr className=' border border-[#2a2a2a] bg-[#2a2a2a] h-1 w-70 m-auto mb-3' />
                        <li className='text-white flex flex-col justify-between mx-4  font-bold text-3xl'>
                            <span className='text-[#cbd5e1] text-[13px]'>TOTAL AMOUNT</span>
                            ${totalPrice}
                        </li>
                    </ul>
                    <button disabled={session ? cartDataBackend.length < 1 : cartDataLocal.length < 1} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={() => {
                        handleSubmit()
                        if (!session) {
                            resetCartLocalStorage()
                        }
                    }}
                        className={`${hover ? 'bg-[#39ad6a]' : ''} bg-[#2aac60] rounded-xl flex w-70 h-15 font-bold m-auto justify-center items-center gap-2 text-lg mb-5 cursor-pointer disabled:cursor-not-allowed disabled:bg-[#116b35]`}>PLACE ORDER <span><img className={`transition duration-200 ease-in-out ${hover ? 'translate-x-2' : 'translate-x-0'}`} src="/arrow.svg" alt="arrow icon svg" /></span></button>
                </div>
            </section>
        </main>
    )
}

export default page
