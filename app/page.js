"use client"
import Link from "next/link";
import { useState } from "react";



export default function Home(){
 const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return(
    <div>
      <Link href="/about" className="mx-100">ABOUT</Link>
      <div className="justify-center items-center flex my-9 bg-gray-500 w-1/2 mx-auto p-4 rounded-lg gap-10 group-hover:flex flex flex-col space-y-4">
      <input
    type="text"
    placeholder="username"
    className="bg-white text-mist-900 placeholder:text-gray-500 mx-4 w-full h-10 rounded-xl"
  />
      <input
    type="password"
    placeholder="password"
    className="bg-white text-mist-900 placeholder:text-gray-500 mx-4 w-full h-10 rounded-2xl"
  />

            <button className="hover:bg-blue-600 border-2 border-violet-700 text-2xl text-white rounded-l h-10 w-full bg-gray-900">Login</button>
      </div>  
    </div>
  );
}