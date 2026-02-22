"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
const page = () => {
    const router = useRouter();
    const redirect = () => {
        router.push('/UserInfo/seller-buyer')
    }
    return (
        <main>
            <h1 className='text-3xl text-center text-[#39ad6a] my-4 font-bold'>Where did you hear about us?</h1>
            <div className='flex flex-col gap-3 justify-center items-center'>
                <button onClick={redirect} className='bg-white w-50 text-[#39ad6a] text-[16px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out p-1.5 px-2 rounded-xl'>Youtube</button>
                <button onClick={redirect} className='bg-white w-50 text-[#39ad6a] text-[16px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out p-1.5 px-2 rounded-xl'>Instagram</button>
                <button onClick={redirect} className='bg-white w-50 text-[#39ad6a] text-[16px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out p-1.5 px-2 rounded-xl'>Facebook</button>
                <button onClick={redirect} className='bg-white w-50 text-[#39ad6a] text-[16px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out p-1.5 px-2 rounded-xl'>Linkdin</button>
                <button onClick={redirect} className='bg-white w-50 text-[#39ad6a] text-[16px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out p-1.5 px-2 rounded-xl'>Other</button>
            </div>
        </main>
    )
}

export default page
