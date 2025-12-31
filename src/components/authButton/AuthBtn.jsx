"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

const AuthBtn = () => {
  const session = useSession();
  return (
    <div className="flex gap-6">
      {session.status == "authenticated" ? (
        <button onClick={()=>signOut()} className=" m-10 flex mx-auto  text-gray-700 transition hover:bg-blue-400 px-2 py-1 hover:text-white rounded">Logout</button>
      ) : (
        <>
        <Link href={"/login"} onClick={()=>signIn("email", {email})}
          className=" m-10 flex mx-auto  text-gray-700 transition hover:bg-blue-400 px-2 py-1 hover:text-white rounded"
        >
          Login
        </Link>
        {/* <button onClick={()=>signIn("email", {email})}
          className=" m-10 flex mx-auto  text-gray-700 transition hover:bg-blue-400 px-2 py-1 hover:text-white rounded"
        >
          Login
        </button> */}

        <Link href={"/register"}
          className=" m-10 flex mx-auto  text-gray-700 transition hover:bg-blue-400 px-2 py-1 hover:text-white rounded "
          // onClick={() => signIn()}
        >
          Register
        </Link>
        </>
      )}
    </div>
  );
};

export default AuthBtn;
