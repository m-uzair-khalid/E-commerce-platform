"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
const DashboardNavbar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const navItems = [
        { href: "/", label: "Home", icon: "/home.svg" },
        { href: "/dashboard", label: "Dashboard", icon: "/dashboard.svg" },
        { href: "/UserInfo/editProducts", label: "Your Products", icon: "/products.svg" },
        { href: "/sellerOrders", label: "Orders", icon: "/Orders.svg" },
        { href: "/analytics", label: "Analytics", icon: "/Analytics.svg" },
        { href: "/settings", label: "Settings", icon: "/Settings.svg" },
    ];

    return (
        <section className="text-white w-[20%] hidden lg:block p-8 h-screen sticky border-r border-[#164221]">
            {/* <Link href="/">
                <div className="flex gap-2">
                    <Image className="object-contain" width={30} height={25} src="/joker1.png" alt="logo" />
                    <h2 className="py-5 text-2xl font-bold">Ajs</h2>
                </div>
            </Link> */}

            <ul className="flex flex-col gap-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <li key={item.href}>
                            <Link href={item.href}>
                                <div
                                    className={`flex gap-3 cursor-pointer p-2 rounded-2xl justify-start items-center
                  transition-all duration-200 ease-in-out
                  hover:bg-[#39ad6a] hover:scale-105 hover:shadow-md ${isActive ? "border-l-4 border-[#39ad6a] rounded-l-none bg-[#11260e]" : ""}
                  `} >
                                    <Image className={``} width={30} height={25} src={item.icon} alt={`${item.label} icon`} />
                                    {item.label}
                                </div>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default DashboardNavbar;
