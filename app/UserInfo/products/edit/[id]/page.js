"use client"
import { useParams } from 'next/navigation';
import React from 'react'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import Loader from '@/components/Loader';
const page = () => {
  const [loading, setLoading] = useState(false)
  const router = useRouter();
  const { id } = useParams();
  const [product, setProduct] = useState({
    title: "",
    price: "",
    stock: "",
    category: "",
    description: "",
    images: []
  })
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setProduct({
        ...product,
        [name]: files[0],
      });
    } else {
      setProduct({
        ...product,
        [name]: value,
      });
    }
  };
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`)
        const data = await res.json()
        if (data.product) {
          setProduct(data.product)
        }
      } catch (error) {
        console.log(error)
      }
    }
    fetchProduct()
  }, [id])

  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault()
    const updatedData = {
      title: product.title,
      price: product.price,
      stock: product.stock,
      category: product.category,
      description: product.description,
    }
    try {
      await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      })
      toast('Product Updated Successfully!', {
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
      setTimeout(() => {
        router.back()
      }, 1000);
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }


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
        onSubmit={handleSubmit}
        className="bg-[#1f2a24] p-6 rounded-2xl w-full max-w-lg mx-auto flex flex-col gap-5 text-white">
        <h2 className="text-2xl font-semibold">Edit Your Product</h2>
        {/* Title */}
        <label className="flex flex-col gap-1">
          <span className="font-medium">Product Title *</span>
          <input
            type="text"
            name="title"
            value={product.title}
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
            value={product.category}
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
            value={product.description}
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
            value={product.price}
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
            value={product.stock}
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
              <span>Saving</span>
            </>
            : 'Save'}
        </button>
      </form>
    </>
  )
}

export default page
