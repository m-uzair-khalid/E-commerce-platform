"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import Link from 'next/link'
import DashboardNavbar from '@/components/DashboardNavbar'
const page = () => {
    const [showModal, setShowModal] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [confirmText, setConfirmText] = useState("")
    const [products, setProducts] = useState([])
    const [hover, setHover] = useState(false)
    useEffect(() => {
        const Products = async () => {
            let res = await fetch('http://localhost:3000/api/products')
            let data = await res.json();
            setProducts(data)
            console.log("bimbim: ", products)
        }
        Products()
    }, [])
    const deleteProduct = async () => {
        if (confirmText !== selectedProduct.title) {
            alert("Product name does not match!")
            return
        } try {
            const res = await fetch("/api/products", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: selectedProduct._id }),
            })

            const data = await res.json()

            if (data.success) {
                toast('Product deleted successfully!', {
                    position: "bottom-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Bounce,
                });
                setProducts(prev => prev.filter(item => item._id !== selectedProduct._id))
                setShowModal(false)
                setConfirmText("")
                setSelectedProduct(null)
            } else {
                alert("Failed to delete")
            }

        } catch (error) {
            console.log(error)
            alert("Something went wrong")
        }
    }

    return (
        <main className='flex'>
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <DashboardNavbar />
            <ul className='flex my-8 m-4 p-4 gap-15 flex-wrap w-[80%]  items-center overflow-y-auto h-screen scrollbar-thin scrollbar-thumb-[#39ad6a] scrollbar-track-[#00FF00]'>
                {products?.length > 0 ? (
                    products.map((item) => (
                        <li
                            key={item._id}
                            className="rounded-2xl w-64 overflow-hidden text-white bg-[#1f2a24] flex flex-col transition duration-300 hover:shadow-xl hover:shadow-[#39ad6a]/30 pb-3.5">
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
                            <div className='flex justify-between mx-3'>
                                <button onClick={() => {
                                    setSelectedProduct(item)
                                    setShowModal(true)
                                }}
                                    onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className=" bg-[#1a0000]  border-[1.5px]   border-red-600   text-red-500  text-[16px]  p-2 px-3  font-semibold  rounded-2xl  cursor-pointer  transition-all  duration-200  ease-in-out  hover:bg-red-600   hover:text-white  hover:shadow-lg  hover:shadow-red-600/40 active:scale-95 flex gap-2 justify-center items-center">
                                    Delete
                                </button>
                                <Link href={`/UserInfo/products/edit/${item.slug}`}>
                                    <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={`bg-black border-[1.5px] border-[#39ad6a] text-[#39ad6a] text-[16px] p-2 px-3 font-semibold rounded-2xl cursor-pointer transition-all duration-150 ease-in hover:bg-[#39ad6a] hover:text-black flex gap-2 justify-center items-center`}>Edit</button>
                                </Link>
                            </div>
                        </li>
                    ))
                ) : (
                    <div className='flex flex-col justify-center items-center w-150 m-auto gap-10'>
                        <p className="text-gray-400 text-center font-semibold text-3xl">You don't have any Products yet</p>
                        <Image width={170} height={170} src="/noProduct.png" alt="no products svg" />
                    </div>
                )}
            </ul>
            {showModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

                    <div className="bg-[#111] text-white p-6 rounded-2xl w-100 shadow-2xl border border-red-600">

                        <h2 className="text-xl font-semibold mb-4 text-red-500">
                            Confirm Deletion
                        </h2>

                        <p className="mb-3 text-gray-400">
                            Type <span className="text-white font-bold">
                                {selectedProduct?.title}
                            </span> to confirm.
                        </p>

                        <input
                            type="text"
                            value={confirmText}
                            onChange={(e) => setConfirmText(e.target.value)}
                            className="w-full p-2 rounded-lg bg-black border border-gray-600 focus:outline-none focus:border-red-500 mb-4"
                            placeholder="Enter product name"
                        />

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowModal(false)
                                    setConfirmText("")
                                }}
                                className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-700 transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={deleteProduct}
                                disabled={confirmText !== selectedProduct?.title}
                                className={`px-4 py-2 rounded-lg font-semibold transition ${confirmText === selectedProduct?.title
                                    ? "bg-red-600 hover:bg-red-700 text-white"
                                    : "bg-red-900/40 text-red-400 cursor-not-allowed"}
          `}
                            >
                                Delete Permanently
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </main>
    )
}

export default page
