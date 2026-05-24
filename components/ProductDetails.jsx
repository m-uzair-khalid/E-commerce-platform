"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ToastContainer, toast, Bounce } from 'react-toastify'
import { useSession } from 'next-auth/react'
import { WhatsappShareButton } from 'react-share'
import { useState, useEffect } from 'react'
const ProductDetails = ({ productDetails }) => {
  const { data: session, status } = useSession()
  const [cartProductDetails, setCartProductDetails] = useState([])
  useEffect(() => {
    setCartProductDetails({ ...productDetails, quantity: 1 })
  }, [productDetails])
  const [products, setProducts] = useState([])
  const router = useRouter();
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
  //increase and decrease the product quantity
  const increase = () => {
    if (cartProductDetails.quantity < 10) {
      setCartProductDetails({ ...cartProductDetails, quantity: cartProductDetails.quantity + 1 })
    }
  }
  const decrease = () => {
    if (cartProductDetails.quantity > 1) {
      setCartProductDetails({ ...cartProductDetails, quantity: cartProductDetails.quantity - 1 })
    }
  }
  const addToCartBackend = async () => {
    if (!session) return
    try {
      await fetch('/api/cart', {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          productId: cartProductDetails._id,
          sellerId: cartProductDetails.sellerId,
          title: cartProductDetails.title,
          description: cartProductDetails.description,
          price: cartProductDetails.price,
          images: cartProductDetails.images,
          stock: cartProductDetails.stock,
          quantity: cartProductDetails.quantity || 1,
          category: cartProductDetails.category || "Electronics", // add category
        })
      })
      toast.success("Added to Cart!", {
        position: "bottom-right",
        theme: "dark",
        transition: Bounce,
      });
    } catch (error) {
      alert("something went wrong!")
      console.log(error)
    }
  }
  //for non logged in users
  const [cartDataLocalStorage, setCartDataLocalStorage] = useState([])
  const addToCartLocal = () => {
    try {
      const storedCart = JSON.parse(localStorage.getItem('cart')) || []
      const updatedCart = [...storedCart, productDetails]
      localStorage.setItem('cart', JSON.stringify(updatedCart))
      setCartDataLocalStorage(updatedCart)
      toast.success("Added to Cart!", {
        position: "bottom-right",
        theme: "dark",
        transition: Bounce,
      });
    } catch (error) {
      toast.error("Something went Wrong!", {
        position: "bottom-right",
        theme: "dark",
        transition: Bounce,
      });
    }
  }
  return (
    <main>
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
      <section className='flex-col lg:flex-row flex my-8 mx-3 lg:mx-7 justify-between'>
        <div className='w-full lg:w-[50%] h-150 rounded-2xl overflow-hidden'>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            loop={false}
            className="h-full w-full"
          >
            {cartProductDetails.images && cartProductDetails.images.length > 0 ? (
              cartProductDetails.images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={`${cartProductDetails.title}-${index}`}
                    className="w-full h-150 object-cover"
                  />
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <img
                  src="/default-profile-pic.jpg"
                  alt="default"
                  className="w-full h-40 object-cover"
                />
              </SwiperSlide>
            )}
          </Swiper>
        </div>
        <div className=' text-white p-3 w-full lg:w-[50%] px-5 lg:px-10 flex flex-col justify-between'>
          <ul className='flex flex-col'>
            <li className='font-bold text-6xl'>{cartProductDetails.title}</li>
            <li className='text-2xl font-medium mt-3'>${cartProductDetails.price}.00</li>
            <li className='text-xl text-[#9d9d9d] mt-5 h-40 overflow-scroll'>{cartProductDetails.description}</li>
            <h3 className='font-semibold my-3'>COLOR</h3>
            <div className='flex justify-center lg:justify-start items-center gap-4'>
              <button className='  bg-[#161616]   border border-transparent  hover:border-[#747474]   hover:bg-[#1f1f1f] hover:shadow-[0_0_12px_rgba(116,116,116,0.3)] transition-all duration-300 ease-in-out  p-3 cursor-pointer w-50 rounded-lg'>
                white
              </button>
              <button className='  bg-[#161616]  border border-transparent  hover:border-[#747474]   hover:bg-[#1f1f1f] hover:shadow-[0_0_12px_rgba(116,116,116,0.3)] transition-all duration-300 ease-in-out  p-3 cursor-pointer w-50 rounded-lg'>
                black
              </button>
            </div>
            <h3 className='font-semibold my-3'>STORAGE</h3>
            <div className='flex justify-center lg:justify-start items-center gap-4'>
              <button className='  bg-[#161616]   border border-transparent  hover:border-[#747474]   hover:bg-[#1f1f1f] hover:shadow-[0_0_12px_rgba(116,116,116,0.3)] transition-all duration-300 ease-in-out  p-3 cursor-pointer w-50 rounded-lg'>
                64 Gb
              </button>
              <button className='  bg-[#161616]  border border-transparent  hover:border-[#747474]   hover:bg-[#1f1f1f] hover:shadow-[0_0_12px_rgba(116,116,116,0.3)] transition-all duration-300 ease-in-out  p-3 cursor-pointer w-50 rounded-lg'>
                128 Gb
              </button>
            </div>

          </ul>
          <div className='flex-col md:flex-row flex gap-0 md:gap-7 mt-7 items-center justify-start lg:justify-center'>
            <div className="flex items-center justify-center bg-[#1f2a24] rounded-xl border border-[#396a45] p-2 px-3 ">

              {/* Decrease */}
              <button
                onClick={() => decrease(cartProductDetails._id)}
                className="px-4 rounded-lg py-2 text-white text-lg hover:bg-[#396a45] transition"
              >
                −
              </button>

              {/* Quantity */}
              <div className="px-4 rounded-lg py-2 w-10 flex justify-center text-[#0df246] font-semibold text-lg">
                {cartProductDetails.quantity}
              </div>

              {/* Increase */}
              <button
                onClick={() => increase(cartProductDetails._id)}
                className="px-4 rounded-lg py-2 text-white text-lg hover:bg-[#396a45] transition"
              >
                +
              </button>

            </div>
            <div className='flex items-center justify-center gap-3'>
              <button onClick={session ? addToCartBackend : addToCartLocal} className='bg-[#39ad6a] text-lg cursor-pointer py-3 px-6 flex gap-1 items-center justify-center rounded-xl text-black font-bold hover:bg-[#2ea45f] my-8'><span><img src="/black-cart.svg" alt="card icon" /></span>ADD TO CART</button>
              <div className='p-2 rounded-lg border cursor-pointer border-[#262626] hover:bg-[#1a1a1a]'>
                <Image width={30} height={30} src="/like.svg" alt="heart svg icon" />
              </div>
              <WhatsappShareButton url="http://localhost:3000/" className='p-2 rounded-lg border cursor-pointer border-[#262626] hover:bg-[#1a1a1a]'>
                <Image width={30} height={30} src="/share.svg" alt="share svg icon" />
              </WhatsappShareButton>
            </div>
          </div>
        </div>
      </section>
      <section className='p-4 text-white px-0 lg:px-7'>
        <h2 className='text-3xl font-bold my-2 mx-7'>You May Also Like</h2>
        <p className='text-[#6c6c6c] text-lg my-2 mx-7'>Curated selections for the modern enthusiast</p>
        <ul className='flex my-8 m-1 lg:m-4 p-1 lg:p-4 gap-10 flex-wrap items-center justify-center'>
          {products?.length > 0 ? (
            products.map((item) => (
              <Link key={item._id} href={`/productsSlug/${item.slug}`}>
                <li className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30">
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

                  <ul className="flex gap-3 text-[#94a3b8] justify-between px-4 mb-2">
                    <li className="text-sm font-extralight">{item.stock} in stock</li>
                    <li className="text-sm font-extralight">Electronics</li>
                  </ul>
                </li>
              </Link>
            ))
          ) : (
            <div className="flex flex-col justify-center items-center w-150 m-auto gap-10">
              <p className="text-gray-400 text-center font-semibold text-3xl">
                You don't have any Products yet
              </p>
              <Image width={170} height={170} src="/noProduct.png" alt="no products svg" />
            </div>
          )}

        </ul>
      </section>
    </main>
  )
}

export default ProductDetails
