"use client"
import {useEffect} from "react";
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation";
import Header from "@/app/components/Header"

const Profile = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  useEffect(() => {
    if (status === "loading") return;
    if(!session) {
      router.push("/");
    }
  }, [session, router, status]);

  return (
    <div>
         <div>
             <Header />
             <p>User Name : {session?.user?.name}</p>
             <p>Email Id : {session?.user?.email}</p>
         </div>
    </div>
  )
}

export default Profile;