"use client"
import React from 'react'
import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import { toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import Loader from '@/components/Loader';
const page = () => {

    // const handleImageChange = (e) => {
    //     const files = Array.from(e.target.files);
    //     setImages(files);

    //     const previews = files.map((file) => URL.createObjectURL(file));
    //     setImagePreviews(previews);
    // };
    const [loading, setLoading] = useState(false)
    const { pending } = useFormStatus();
    const router = useRouter();
    const [productData, setProductData] = useState({
        title: "",
        category: "",
        description: "",
        price: "",
        stock: "",
        images: [],
    })
    console.log(productData)
    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (files) {
            setProductData({
                ...productData,
                [name]: Array.from(files), // ✅ store all files
            });
        } else {
            setProductData({
                ...productData,
                [name]: value,
            });
        }
    };

    const SubmitData = async (e) => {
        setLoading(true)
        e.preventDefault();
        const data = new FormData();
        Object.keys(productData).forEach((key) => {
            if (key === "images") {
                productData.images.forEach((file) => {
                    data.append("images", file); // same key name
                });
            } else {
                data.append(key, productData[key]);
            }
        });
        try {

            const response = await fetch("http://localhost:3000/api/products", {
                method: "POST",
                body: data,
            });

            if (response.ok) {
                setProductData({
                    title: "",
                    description: "",
                    price: "",
                    stock: "",
                    images: [],
                });

                toast.success("Product added Successfully!", {
                    position: "bottom-right",
                    theme: "dark",
                    transition: Bounce,
                });

                setTimeout(() => {
                    router.push('/dashboard');
                }, 2000);
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    };


    return (
        <>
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
            <form
                onSubmit={SubmitData}
                className="bg-[#1f2a24] p-6 rounded-2xl w-full max-w-lg mx-auto flex flex-col gap-5 text-white"
            >
                <h2 className="text-2xl font-semibold">Add New Product</h2>

                {/* Title */}
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Product Title *</span>
                    <input
                        type="text"
                        name="title"
                        value={productData.title}
                        onChange={handleChange}
                        required
                        className="p-2 rounded-md bg-[#2f4137] border border-gray-600 focus:border-green-400 focus:outline-none"
                    />
                </label>
                <div>
                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Product Category *</span>
                    </label>
                    <select
                        name="category"
                        required
                        value={productData.category}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-[#2f4137] border border-gray-600 focus:border-green-400 focus:outline-none w-full"
                    >
                        <option value="">Select Category</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                        <option value="Gaming">Gaming</option>
                        <option value="Programming">Programming</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                {/* Description */}
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Description</span>
                    <textarea
                        value={productData.description}
                        name="description"
                        onChange={handleChange}
                        rows={4}
                        className="p-2 rounded-md bg-[#2f4137] border border-gray-600 focus:border-green-400 focus:outline-none resize-none"
                    />
                </label>

                {/* Price */}
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Price ($) *</span>
                    <input
                        type="number"
                        value={productData.price}
                        name="price"
                        onChange={handleChange}
                        required
                        min="0"
                        step="0.01"
                        className="p-2 rounded-md bg-[#2f4137] border border-gray-600 focus:border-green-400 focus:outline-none"
                    />
                </label>

                {/* Stock */}
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Stock</span>
                    <input
                        type="number"
                        value={productData.stock}
                        name="stock"
                        onChange={handleChange}
                        min="0"
                        className="p-2 rounded-md bg-[#2f4137] border border-gray-600 focus:border-green-400 focus:outline-none"
                    />
                </label>

                {/* Images */}
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Product Images</span>
                    <input
                        type="file"
                        name="images"
                        multiple
                        accept="image/*"
                        onChange={handleChange}
                        className="text-white"
                    />
                </label>
                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 py-2 px-4 disabled:bg-[#556d60] bg-green-500 hover:bg-green-600 rounded-md font-semibold transition-colors flex justify-center items-center gap-3 cursor-pointer" >
                    {loading ?
                        <>
                            <Loader />
                            <span>Adding</span>
                        </>
                        : 'Add product'}
                </button>
            </form>
        </>
    )
}
export default page

