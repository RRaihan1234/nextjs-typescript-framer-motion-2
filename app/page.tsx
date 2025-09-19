'use client';
import { useSession } from "next-auth/react"
import HomeText from "@/app/components/HomeText";
import DashboardCards from "@/app/components/DashboardCards";
import GoogleAuth from "@/app/components/GoogleAuth";
import Header from "@/app/components/Header"

export default function Home() {
  const { data: session } = useSession();

  return (
    <div>
       {!session && <GoogleAuth />}
       {session && <div>
           <Header />
           <HomeText />
           <DashboardCards />
       </div>}
    </div>
  );
}
