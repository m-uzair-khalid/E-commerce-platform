"use client"
import React from 'react'
import Image from 'next/image'
import { useEffect } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
const Settings = () => {
    const { data: session, status } = useSession()
    const router = useRouter();
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/Login')
        }
    }, [status, router])
    return (
        <main className='flex bg-black min-h-screen'>
            {/* left section */}
            <section className='w-[25%]  text-white p-5 justify-between flex flex-col border-r border-[#164221]'>
                <div>
                    <Link href={'/'}>
                        <div className='flex gap-2'>
                            <Image className='object-contain' width={30} height={25} src="/joker1.png" alt="hehe" />
                            <h2 className='py-5 text-2xl font-bold'>Ajs</h2>
                        </div>
                    </Link>
                    <h3 className='text-[#4a4a4a] text-sm font-bold mx-2 my-4'>MENU</h3>
                    <ul className='flex flex-col gap-1'>
                        <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-dashboard.svg" alt="" /></span> Overview</li>
                        <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-order.svg" alt="" /></span> Orders</li>
                        <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-heart.svg" alt="" /></span> Wishlist</li>
                    </ul>
                    <h3 className='text-[#4a4a4a] text-sm font-bold mx-2 my-4'>ACCOUNT</h3>
                    <ul className='flex flex-col gap-1'>
                        <Link href={'/editProfile'}>
                            <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-edit.svg" alt="edit svg icon" /></span> Edit Profile</li>
                        </Link>
                        <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-notification.svg" alt="" /></span> Notifications</li>
                        <li className='flex gap-2 text-[#9d9d9d] cursor-pointer p-2'><span><img src="/grey-support.svg" alt="" /></span> Support</li>
                    </ul>
                </div>
                <button onClick={() => { signOut() }} className='p-1.5 px-3 rounded-xl hover:bg-[#211010] cursor-pointer flex justify-start gap-3 text-[#EA3323] text-lg font-semibold items-center'><span><img src="/red-logout.svg" alt="red logout icon" /></span>Log Out</button>
            </section>
            {/* right section */}
            <section className='w-[75%]  text-white'> hello</section>
        </main>
    )
}

export default Settings
