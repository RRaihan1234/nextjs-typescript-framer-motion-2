"use client"
import { signOut } from "next-auth/react"

const LogoutBtn = () => {
  return (
    <div>
        <button 
           onClick={() => signOut()} 
           className="bg-orange-300 m-4 rounded flex justify-center items-center w-36 cursor-pointer"
           >
            Sign out
        </button>
    </div>
  )
}

export default LogoutBtn;