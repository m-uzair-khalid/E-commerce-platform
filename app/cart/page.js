"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
const page = () => {
  const { data: session, status } = useSession()
  const router = useRouter();
  const [cartDataBackend, setCartDataBackend] = useState([])
  const [cartDataLocal, setCartDataLocal] = useState([])
  const [hover, setHover] = useState(false)
  //increase or decrease product quantity
  const increase = (id) => {
    if (session) {
      setCartDataBackend(prev => prev.map(item =>
        item._id === id && item.quantity < 9 ? { ...item, quantity: item.quantity + 1 } : item
      ))
    }
    else {
      setCartDataLocal(prev => prev.map(item =>
        item._id === id && item.quantity < 9 ? { ...item, quantity: item.quantity + 1 } : item
      ))
    }
  }
  const decrease = (id) => {
    if (session) {
      setCartDataBackend(prev => prev.map(item =>
        item._id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      ))
    }
    else {
      setCartDataLocal(prev => prev.map(item =>
        item._id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      ))
    }
  }
  //calculate total amount of products
  const cart = session ? cartDataBackend : cartDataLocal
  const totalPrice = cart.reduce((total, item) => {
    return total + (Number(item.price)) * Number(item.quantity || 1)
  }, 0)
  // for logged in users
  useEffect(() => {
    if (!session) return
    const getCartDataBackend = async () => {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setCartDataBackend(data)
    }
    getCartDataBackend();
  }, [session])
  const handleDelete = async (productId) => {
    if (!session) return
    try {
      await fetch('/api/cart', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      })
      const res = await fetch('/api/cart')
      const body = await res.json();
      setCartDataBackend(body)
      console.log('body: ', body)
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong!", {
        position: "bottom-right",
        theme: "dark",
        transition: Bounce,
      });
    }
  }
  //for non logged in users
  useEffect(() => {
    if (session) return
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    setCartDataLocal(cart)
  }, [])
  const localDelete = (id) => {
    if (session) return
    try {
      const updatedCart = cartDataLocal.filter(item => item.productId !== id)
      localStorage.setItem('cart', JSON.stringify(updatedCart))
      setCartDataLocal(updatedCart)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <main className='font-inter bg-[#0f2316] flex flex-col lg:flex-row'>
      <section className='w-full lg:w-[62%] h-auto p-6 py-8'>
        <div className='flex justify-between items-center py-3'>
          <h1 className='text-white font-bold text-2xl lg:text-3xl'>Shopping Cart</h1>
          <p className='text-[#718796]'>{session ? cartDataBackend.length : cartDataLocal.length} items selected</p>
        </div>
        <ul className='flex flex-col gap-5 py-10'>
         {cart?.length !== 0 ? cart.map((item) => {
  return (
    <li
      key={item.productId}
      className="flex flex-col md:flex-row bg-[#1b2e22] p-4 md:p-5 rounded-xl justify-between md:items-center gap-4"
    >

      {/* LEFT SIDE */}
      <div className="flex gap-3 md:gap-4">

        {/* Product Image */}
        <div className="w-20 h-20 md:w-32 md:h-auto rounded-xl overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={
              Array.isArray(item.images)
                ? item.images[0]
                : item.images || "/default-profile-pic.jpg"
            }
            alt="product image"
          />
        </div>

        {/* Product Info */}
        <ul className="flex flex-col gap-2">
          <li className="text-white font-bold text-lg md:text-2xl">
            {item?.title}
          </li>

          <li className="text-[#718796] text-sm">details</li>

          {/* Quantity */}
          <li className="flex items-center bg-[#1f2a24] rounded-xl overflow-hidden border border-[#396a45] w-fit">

            <button
              onClick={() => decrease(item._id)}
              className="px-3 md:px-4 py-2 text-white text-lg hover:bg-[#396a45] transition"
            >
              −
            </button>

            <div className="px-4 md:px-6 py-2 w-10 flex justify-center text-[#0df246] font-semibold text-lg">
              {item.quantity}
            </div>

            <button
              onClick={() => increase(item._id)}
              className="px-3 md:px-4 py-2 text-white text-lg hover:bg-[#396a45] transition"
            >
              +
            </button>

          </li>
        </ul>
      </div>

      {/* RIGHT SIDE */}
      <ul className="flex flex-row md:flex-col justify-between md:items-start items-center gap-3 md:gap-6">

        <li className="text-white text-lg md:text-xl font-bold">
          ${item.price}.00
        </li>

        <button
          onClick={() => {
            session
              ? handleDelete(item.productId)
              : localDelete(item.productId)
          }}
          className="text-[#f87171] text-sm flex gap-1 items-center cursor-pointer"
        >
          <Image
            width={18}
            height={18}
            src="/delete.svg"
            alt="delete button svg icon"
          />
          REMOVE
        </button>

      </ul>
    </li>
  )
}) : (
  <span className="text-white text-center text-xl lg:text-3xl font-bold">
    Nothing in the cart yet!
  </span>
)}

        </ul>
      </section>
      <section className='w-full lg:w-[38%]'>

        <div className='bg-[#1b2e22] rounded-xl px-8 m-4 my-12 py-12'>
          <h2 className='text-white font-bold text-2xl pb-8'>Order Summary</h2>
          <ul className='flex flex-col gap-3.5'>
            <li className='text-white flex justify-between'><span className='text-[#718796]'>Subtotal</span>${totalPrice}</li>
            <li className='text-[#39ad6a] flex justify-between'><span className='text-[#718796]'>Estimated Shipping</span>FREE</li>
            <li className='text-white flex justify-between'><span className='text-[#718796]'>Taxes</span>$0.00</li>
          </ul>
          <hr className=' border border-[#334439] bg-[#334439] h-0.5 w-70 m-auto my-3 rounded-full' />
          <div className='text-[#39ad6a] font-bold text-3xl flex justify-between'>
            <span className='text-white text-xl'>Total</span>
            ${totalPrice}
          </div>
          <Link href={'/checkout'}>
            <button disabled={session ? cartDataBackend.length < 1 : cartDataLocal < 1} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={`flex gap-2.5 ${hover ? 'bg-[#2aac60]' : 'bg-[#39ad6a]'} justify-center items-center disabled:bg-[#25804b] disabled:cursor-not-allowed px-4 m-auto py-4 rounded-2xl font-extrabold text-xl my-6 cursor-pointer`}>Proceed to Checkout <span><img className={`object-contain transition duration-200 ease-in-out ${hover ? 'translate-x-1.5' : 'translate-x-0'}`} src="/arrow.svg" alt="right arrow svg icon" /></span></button>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default page
