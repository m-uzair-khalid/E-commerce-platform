"use client"
import React from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
const page = () => {
    const { data: session, status } = useSession()
    const router = useRouter();
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/Login')
        }
    }, [status, router])
    const redirect = () => {
        router.push('/UserInfo/seller')
    }

    return (
        <>
            <main className='flex flex-col justify-center items-center m-4 my-7 gap-4 font-inter'>
                <h1 className='text-[#39ad6a] text-3xl'>What Type of account you want to make?</h1>
                <button onClick={redirect} className='bg-white text-[#39ad6a] text-[20px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out my-1.5 font-semibold p-1.5 px-3 rounded-xl'>
                    Make a seller account
                </button>
                <button onClick={redirect} className='bg-white text-[#39ad6a] text-[20px] cursor-pointer hover:bg-[#39ad6a] hover:text-white trasnition duration-200 ease-in-out my-1.5 font-semibold p-1.5 px-3 rounded-xl'>
                    Make a buyer account
                </button>
            </main>
        </>
    )
}

export default page
