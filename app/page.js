import Image from "next/image";
import CyberSecurityProducts from "@/components/CyberSecurityProducts";
import GamingProducts from "@/components/GamingProducts";
export default function Home() {
  return (
    <>
      <main>
        <section className="w-full h-120 relative flex items-center font-inter">
          <img className="absolute inset-0 object-cover bg-no-repeat brightness-30 w-full h-full" src="/binary.jpg" alt="binary code background image" />
          {/* left */}
          <div className=" absolute border-[1.5px] border-[#39ad6a] right-10 left-8 md:left-14 w-[84%] sm:w-[92%] md:w-[40%] h-auto bg-black rounded-4xl p-6 ani-load-left">
            <div className="flex flex-col gap-3">
              <p className="text-[#54d98b] font-bold">&lt;DEVTOOLS/&gt;</p>
              <h2 className="text-white text-[55px] md:text-[72px] font-bold md:font-extrabold w-[80%]">Next-Gen <span className="text-[#39ad6a]">Gadgets</span> </h2>
              <p className="text-[#979eaa] text-[13px] md:text-[18px]">Premium hardware for developers, programmers, and tech enthusiasts. Elevate your coding experience.</p>
            </div>
          </div>
          {/* right */}
          <div className="hidden md:flex flex-col justify-center items-end gap-7 absolute right-15 w-[40%] ani-load-right">
            <div className="bg-black w-[45%] h-[43%] border-[1.5px] border-[#39ad6a] flex flex-col justify-center gap-3 p-3  rounded-3xl float-card">
              <h2 className="text-[#39ad6a] text-2xl font-bold">&lt;&gt;</h2>
              <h3 className="text-white text-[16px]">Dev-First Design</h3>
              <p className="text-[#979eaa] text-[14px]">Built for long coding sessions</p>
            </div>
        
            <div className="bg-[#39ad6a] text-black p-3 py-8 rounded-3xl">
              <Image width={30} height={30} src="/delivery.svg" alt="delivery" />
              <h2 className=" text-[16px] font-bold">Free shipping over $100</h2>
              <p className=" text-[14px]">On all tech gear</p>
            </div>
          </div>
        </section>
        <section className="p-5">
          <CyberSecurityProducts />
          <GamingProducts />
        </section>
      </main>
    </>
  );
}
