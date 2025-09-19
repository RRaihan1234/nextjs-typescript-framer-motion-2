"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavSection = () => {
  const pathname = usePathname();

  return (
    <div className="flex items-center">
          <nav className="text-center">
                {/* <Link href="/" className={`pathname === "/" ? text-blue-600 font-bold : text-gray-600 mr-3`}>Home</Link> */}
                <Link href="/" className={`mr-3 ${pathname === "/" ? "text-blue-600 font-bold" : "text-gray-600"}`}>Home</Link>
                <Link href="/profile" className={`mr-3 ${pathname === "/profile" ? "text-blue-600 font-bold" : "text-gray-600"}`}>Profile</Link>
                <Link href="/posts" className={`mr-3 ${pathname === "/posts" ? "text-blue-600 font-bold" : "text-gray-600"}`}>Posts</Link>
                <Link href="/users" className={`${pathname === "/users" ? "text-blue-600 font-bold" : "text-gray-600"}`}>Users</Link>
          </nav>
    </div>
  )
}

export default NavSection;