"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from "lucide-react"
import { usePathname, useSearchParams } from 'next/navigation'
import { useClickAway } from "@uidotdev/usehooks";
import { useCart } from '@/context/CartContext'
const Navbar = () => {
    const [seller, setSeller] = useState([])
    const [cartData, setCartData] = useState("")
    const { data: session, status } = useSession()
    const [searchOptions, setSearchOptions] = useState([])
    console.log("sjd: ", searchOptions)
    const [focus, setFocus] = useState(false)
    const [query, setQuery] = useState({ search: "" })
    const pathname = usePathname();
    const [hamburger, setHamburger] = useState(false)
    const [profile, setProfile] = useState(false)
    //get products for search bar
    useEffect(() => {
        const products = async () => {
            const res = await fetch('/api/products/searchProducts')
            const data = await res.json();
            setSearchOptions(data)
        }
        products();
    }, [])
    // close hamburger after when route changes
    useEffect(() => {
        console.log('Route changed to:', pathname);
        setProfile(false)
        setQuery({ search: "" })
    }, [pathname]);
    //close hamburger when user clicks outside of it
    const ref = useClickAway(() => {
        setProfile(false);
    });
    //close hamburger when user clicks outside of it
    const ref2 = useClickAway(() => {
        setTimeout(() => {
            setFocus(false);
        }, 300);
    });
    //show number of items in the cart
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
    //handle change for search bar
    const handleChange = (e) => {
        setQuery({ ...query, [e.target.name]: e.target.value })
    }
    //Enter key function 
    // fix it later

    // const handleEnterKey = (event) => {
    //     if (event.key === "Enter") {
    //         return
    //     }

    // }
    return (
        <>
            <nav className='bg-black text-white text-[26px] font-bold flex justify-between px-10 py-3 items-center sticky z-99 font-inter'>
                <div className='p-1.5 rounded-full hover:bg-[#101b15] cursor-pointer'>
                    <Image onClick={() => setHamburger(true)} onBlur={() => setHamburger(false)} className='object-contain relative' width={25} height={25} src="/hamburger.svg" alt="hamburger icon" />
                    <div className={`${hamburger ? 'translate-x-0' : 'translate-x-0 max-w-0 py-1 opacity-0'} absolute transition duration-200 ease-in-out border left-0 top-0 bg-black w-[27%] p-3 px-5 `}>
                        <Image onClick={() => setHamburger(false)} className='cursor-pointer my-2 mx-6' width={25} height={25} src="/hamburger.svg" alt="" />
                        <ul className='gap-3.5 flex flex-col text-lg font-semibold  text-white'>
                            <li className='hover:text-[#39ad6a] transition duration-200 ease-in-out text-gray-400'>Home</li>
                            <li className='hover:text-[#39ad6a] transition duration-200 ease-in-out text-gray-400'>Cart</li>
                            <li className='hover:text-[#39ad6a] transition duration-200 ease-in-out text-gray-400'>Featured Products</li>

                        </ul>
                        <button className='font-bold text-[16px] bg-[#39ad6a] p-2 hover:text-black hover:bg-[#2d9b5b] cursor-pointer rounded-xl transition duration-200 ease-in-out'>Login/Signup</button>
                    </div>
                </div>
                <Link href={'/'}>
                    <div className='flex gap-1.5'>
                        {/* <Image className='object contain' width={25} height={25} src="/joker1.png" alt='hehe' /> */}
                        <h1>Ajs</h1>
                    </div>
                </Link>
                <ul className='flex gap-5'>
               
                    {/* <div
                        className={`flex items-center rounded-full bg-[#0a0a0a] border-2 px-4 py-2
      transition-all duration-300 ease-in-out
      ${focus ? "w-80 border-green-500 shadow-lg" : "w-44 border-gray-700"} relative`}>
                        <Search size={18} className="text-gray-400 mr-2" />
                        <input
                            ref={ref2}
                            autoComplete="off"
                            onChange={handleChange}
                            type="text"
                            placeholder="Search..."
                            onFocus={() => setFocus(true)}
                            // onBlur={() => { setFocus(setTimeout(() => { false }, 1000)) }}
                            value={query.search}
                            name="search"
                            className="bg-transparent outline-none text-white text-sm w-full placeholder-gray-500"
                        />
                        {(query.search.length > 0 && focus) &&
                            <div className='  top-10 w-full left-0 bg-black text-sm text-gray-400 p-2 px-10 font-normal absolute'>
                                {searchOptions?.map((item) => {
                                    return <div key={item._id}>
                                        <Link href={`/searchProducts/${item.category}`}>
                                            <span>{[...query.search.toLowerCase()].find(char => item.category.toLowerCase().includes(char)) ? item.category : ""}</span>
                                        </Link>
                                    </div>
                                })}
                            </div>
                        }
                    </div> */}
                         {!session &&
                        <li className='hover:bg-[#152017] rounded-2xl flex justify-center items-center '>
                            <Link href={'/Login'}>
                                <button className=' cursor-pointer p-1.5 px-2 text-[16px] font-semibold text-[#39ad6a]'>
                                    Login/Signup
                                </button>
                            </Link>
                        </li>
                    }
                    <Link href={'/cart'}>
                        <li className='p-1.5 rounded-full hover:bg-[#101b15] cursor-pointer object-contain relative'>
                            <Image width={25} height={25} src="/cart.svg" alt="cart icon" />
                            <span className={`${cartCount ? 'block' : 'hidden'} absolute text-sm font-medium top-0 left-5 bg-[#39ad6a] rounded-full px-1.5`}>{cartCount}</span>
                        </li>
                    </Link>
                    {session &&
                        <li ref={ref} className=' rounded-full hover:bg-[#101b15] cursor-pointer object-contain  w-10 h-10 relative'>
                            <img onClick={() => setProfile(!profile)} className='w-full h-full rounded-full' src={seller?.picture} alt="cart icon" />
                            <div className={`absolute top-10 -right-13 w-60 h-auto bg-[#2f4137] p-5 rounded-2xl  text-[15px] font-semibold flex flex-col gap-5 transform transition-all duration-300 ease-out origin-top-right ${profile ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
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
