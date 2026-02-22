"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useClickAway } from "@uidotdev/usehooks";
import { useCart } from '@/context/CartContext'
const Navbar = () => {
    const [openHamburger, setOpenHamburger] = useState(false)
    const ref = useClickAway(() => {
        setOpenHamburger(false);
    });
    const [seller, setSeller] = useState([])
    const [cartData, setCartData] = useState("")
    const { data: session, status } = useSession()
    const { cartCount } = useCart();
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/seller")
                const data = await res.json()
                setSeller(data[0])
            } catch (error) {
                console.log(error)
            }
        }

        getData()
    }, [])
 
    return (
        <>
            <nav className='bg-black text-white text-[26px] font-bold flex justify-between px-10 py-3 items-center sticky z-99'>
                <div className='p-1.5 rounded-full hover:bg-[#101b15] cursor-pointer'>
                    <Image className='object-contain' width={25} height={25} src="/hamburger.svg" alt="hamburger icon" />
                </div>
                <Link href={'/'}>
                    <div className='flex gap-1.5'>
                        <Image className='object contain' width={25} height={25} src="/joker1.png" alt='hehe' />
                        <h1>Ajs</h1>
                    </div>
                </Link>
                <ul className='flex gap-5'>
                    {!session &&
                        <li className='hover:bg-[#152017] rounded-2xl flex justify-center items-center '>
                            <Link href={'/Login'}>
                                <button className=' cursor-pointer p-1.5 px-2 text-[16px] font-semibold text-[#39ad6a]'>
                                    Login/Signup
                                </button>
                            </Link>
                        </li>
                    }
                    <li className='p-1.5 rounded-full hover:bg-[#101b15] cursor-pointer object-contain'>
                        <Image width={25} height={25} src="/search.svg" alt="Search icon" />
                    </li>
                    <Link href={'/cart'}>
                        <li className='p-1.5 rounded-full hover:bg-[#101b15] cursor-pointer object-contain relative'>
                            <Image width={25} height={25} src="/cart.svg" alt="cart icon" />
                            <span className={`${cartCount ? 'block' : 'hidden'} absolute text-sm font-medium top-0 left-5 bg-[#39ad6a] rounded-full px-1.5`}>{cartCount}</span>
                        </li>
                    </Link>
                    {session &&

                        <li ref={ref} className=' rounded-full hover:bg-[#101b15] cursor-pointer object-contain  w-10 h-10 relative'>
                            <img onClick={() => setOpenHamburger(!openHamburger)} className='w-full h-full rounded-full' src={seller?.picture} alt="cart icon" />
                            <div className={`absolute top-10 -right-13 w-60 h-auto bg-[#2f4137] p-5 rounded-2xl  text-[15px] font-semibold flex flex-col gap-5 transform transition-all duration-300 ease-out origin-top-right ${openHamburger ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                                <Link href={'/dashboard'}>
                                    <ul className='flex items-center gap-2'>
                                        <img className='w-8 h-8 rounded-full' src={seller?.picture} alt="seller profile picture" />
                                        <ul className='flex flex-col'>
                                            <li className='text-[#e1d9d9] hover:text-[#ffff]'>View Profile</li>
                                            <li className='font-extralight text-[13px]'>{seller?.storeName}</li>
                                        </ul>
                                    </ul>
                                </Link>
                                <ul className='flex flex-col gap-5'>
                                    <li className='text-[#e1d9d9] hover:text-[#ffff] flex items-center gap-3.5'><span><Image width={18} height={18} src="/darkmode.svg" alt="display mode svg icon" /></span> Display</li>
                                    <Link href={'/UserInfo/seller'}>
                                        <li className='text-[#e1d9d9] hover:text-[#ffff] flex items-center gap-3.5'><span><Image width={18} height={18} src="/edit.svg" alt=" edit svg icon" /></span> Edit Profile</li>
                                    </Link>
                                    <li className='text-[#e1d9d9] hover:text-[#ffff] flex items-center gap-3.5'><span><Image width={18} height={18} src="/settings.svg" alt="settings svg icon" /></span> Settings</li>
                                    <li className='text-[#e1d9d9] hover:text-[#ffff] flex items-center hover:bg-[#393636] rounded-2xl justify-center'>
                                        <img src="/red-logout.svg" alt="logout svg icon" />
                                        <button onClick={() => { signOut() }} className=' cursor-pointer p-1.5 px-2 text-[16px] font-semibold text-[#EA3323]'>
                                            Log Out
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </li>

                    }
                    <div>

                    </div>
                </ul>

            </nav>
        </>
    )
}

export default Navbar
