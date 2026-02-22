"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
const sellerProfile = ({ sellerDetails, productDetails }) => {
  const { data: session, status } = useSession()
  const router = useRouter();
  const [seller, setSeller] = useState([])
  const [products, setProducts] = useState([])
  console.log("pr",products.productCategory)
  useEffect(() => {
    if (productDetails) {
      setProducts(productDetails)
    }
  }, [productDetails])
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push('/Login')
    }
  }, [status, router])
  return (
    <div>
      <main className='font-inter bg-black min-h-screen'>
        <section className='flex w-full h-125  bg-[#0f1010]'>
          <div className='flex items-center w-[35%] '>
            <div className='bg-black text-white border border-gray-600 hover:border hover:border-[#39ad6a] rounded-2xl transition duration-200 ease-in-out mx-20 py-10 w-80 h-auto flex justify-center items-center flex-col cursor-default  hover:shadow-xl hover:shadow-[#39ad6a]/30'>
              <div className="w-40 h-40 relative flex mb-6 items-center justify-center">
                {/* Animated Ring */}
                <div className="avatar-ring-right"></div>
                <div className="avatar-ring-left"></div>

                {/* Profile Image */}
                <img
                  className="rounded-full w-full h-full object-cover relative z-10"
                  src={sellerDetails?.picture}
                  alt="default profile pic svg icon"
                />

              </div>


              <h2 className='text-[30px] font-bold text-center'>{sellerDetails?.storeName}</h2>
              <ul className='flex gap-3'>
                <li>{sellerDetails?.address}</li>
                <li>since 2015</li>
              </ul>
            </div>
          </div>
          <div className='w-[65%] flex justify-center items-center'>
            <div className='w-160 p-3 flex flex-col gap-3'>
              <h1 className='text-[48px] text-white font-bold'>Your Trusted Partner for <span className='text-[#39ad6a] '>Premium Tech Products</span> </h1>
              <p className='text-[18px] text-[#888888] wrap-break-word'>{sellerDetails?.storeDescription}</p>
              <div className='flex gap-3.5'>
                <button className='bg-[#39ad6a] text-black text-[16px] p-3 px-4 font-semibold rounded-2xl transition duration-200 ease-in hover:scale-105 hover:bg-[#56b87f] cursor-pointer'>Browse products</button>
                <button className='bg-black border-[1.5px] border-[#39ad6a] text-[#39ad6a] text-[16px] p-3 px-4 font-semibold rounded-2xl cursor-pointer transition duration-200 ease-in hover:bg-[#39ad6a] hover:text-black'>Learn more</button>
              </div>
            </div>
          </div>
        </section>
        <section className='my-20'>

          <ul className='flex my-8 m-4 p-4 gap-10 flex-wrap  items-center'>
            {
              // productDetails?.length > 0 ? (
              products.map((item) => (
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

              // : (
              //     <div className='flex flex-col justify-center items-center w-150 m-auto gap-10'>
              //         <p className="text-gray-400 text-center font-semibold text-3xl">You don't have any Products yet</p>
              //         <Image width={170} height={170} src="/noProduct.png" alt="no products svg" />
              //     </div>
              // )
            }
          </ul>

        </section>
      </main>
    </div>
  )
}

export default sellerProfile
