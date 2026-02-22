"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import Loader from '@/components/Loader'
import { useRouter } from 'next/navigation'
const Page = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        storeName: "",
        businessType: "",
        description: "",
        phone: "",
        address: "",
        website: "",
        picture: null,
    })
    console.log("hehe", formData)
    useEffect(() => {
        const getData = async () => {
            const res = await fetch("/api/seller")
            const data = await res.json();
            console.log("datatta", data)
            setFormData({
                storeName: data[0].storeName ?? "",
                businessType: data[0].businessType ?? "",
                description: data[0].storeDescription ?? "",
                phone: data[0].phoneNumber ?? "",
                address: data[0].address ?? "",
                website: data[0].website ?? "",
                picture: null, // never set file from API
            });
        }
        getData();
    }, [])
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({
                ...formData,
                [name]: files[0],
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };
    const handleSubmit = async (e) => {
        setLoading(true)
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            data.append(key, formData[key]);
        });
        try {
            const res = await fetch("/api/seller", { method: "PUT", body: data })
            if (!res.ok) {
                throw new Error("Failed to update Profile!")
            }
            toast.success("Profile updated successfully!");
            setTimeout(() => {
                router.push('/dashboard')
            }, 1000);
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong");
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
            <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-black">

                <div className="w-full max-w-2xl bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl p-10 shadow-2xl">

                    {/* Title */}
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Edit Your Seller Profile
                    </h1>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        {/* Store Name */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Store Name
                            </label>
                            <input
                                type="text"
                                name="storeName"
                                required
                                value={formData.storeName}
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                placeholder="Enter your store name"
                            />
                        </div>
                        {/* Profile Picture */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Profile Picture
                            </label>
                            <input
                                type="file"
                                name="picture"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 file:bg-[#39ad6a] file:text-black file:border-0 file:rounded-md file:px-4 file:py-2"
                            />
                        </div>

                        {/* Business Type */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Business Type
                            </label>
                            <select
                                name="businessType"
                                required
                                value={formData.businessType}
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                            >
                                <option value="">Select type</option>
                                <option value="individual">Individual</option>
                                <option value="company">Company</option>
                                <option value="brand">Brand</option>
                                <option value="dropshipper">Dropshipper</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Store Description
                            </label>
                            <textarea
                                name="description"
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                placeholder="Tell customers about your store"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Phone Number
                            </label>

                            <div className="flex gap-3">

                                {/* Country Code Dropdown */}
                                <select
                                    name="countryCode"
                                    className="bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                >
                                    <option value="+1">🇺🇸 +1</option>
                                    <option value="+44">🇬🇧 +44</option>
                                    <option value="+92">🇵🇰 +92</option>
                                    <option value="+91">🇮🇳 +91</option>
                                    <option value="+61">🇦🇺 +61</option>
                                    <option value="+971">🇦🇪 +971</option>
                                </select>

                                {/* Phone Input */}
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="flex-1 bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                    placeholder="234 567 890"
                                />

                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Business Address
                            </label>
                            <input
                                type="text"
                                name="address"
                                required
                                value={formData.address}
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                placeholder="City, Country"
                            />
                        </div>

                        {/* Website */}
                        <div>
                            <label className="block text-sm font-semibold text-[#39ad6a] mb-2">
                                Website (Optional)
                            </label>
                            <input
                                type="url"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                className="w-full bg-black border border-[#2a2a2a] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#39ad6a] focus:ring-1 focus:ring-[#39ad6a] transition"
                                placeholder="https://yourstore.com"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`${loading ? "bg-[#274332]" : "bg-[#39ad6a]"} hover:bg-[#2e8f58] text-black font-bold py-3 rounded-xl mt-4 transition-all duration-300  cursor-pointer flex justify-center items-center gap-3`}
                        >
                            {loading ?
                                <>
                                    <Loader />
                                    <span>Setting up profile</span>
                                </>
                                : 'Add product'}
                        </button>

                        <button className='text-[#39ad6a] cursor-pointer'>Skip &gt;&gt;</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Page
