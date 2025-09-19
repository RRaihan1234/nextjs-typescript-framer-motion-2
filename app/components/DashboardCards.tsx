/* import useFetch from "@/app/components/customHooks/useFetch";
import SingleDashboardCard from "@/app/components/SingleDashboardCard";

export default async function DashboardCard() {
  const posts = await useFetch("https://jsonplaceholder.typicode.com/posts");
  const users = await useFetch("https://jsonplaceholder.typicode.com/users");

  return (
    <div className="flex justify-center">
           <SingleDashboardCard posts={posts}/>
           <SingleDashboardCard users={users}/>
    </div>
  );
} */

"use client";
import useFetch from "@/app/components/customHooks/useFetch";
import SingleDashboardCard from "@/app/components/SingleDashboardCard";

export default function DashboardCard() {
  const {posts} = useFetch("https://jsonplaceholder.typicode.com/posts");
  const {users} = useFetch("https://jsonplaceholder.typicode.com/users")
  

  return (
    <div className="flex justify-center">
           <SingleDashboardCard posts={posts}/>
           <SingleDashboardCard users={users}/>
    </div>
  );
}
