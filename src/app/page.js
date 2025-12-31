'use client'
import Banner from "@/components/Banner";
import { useSession } from "next-auth/react";


 const Home =()=> {
  const session =useSession()
  return (
    <div className=" min-h-screen items-center justify-center bg-zinc-50 font-sans ">
   <div>
    <h1 className="border-2">{JSON.stringify(session)}</h1>

   </div>
    <Banner></Banner>
     
    </div>
  );
}
export default Home