"use client";
import useFetch from "@/app/components/customHooks/useFetch";
import Link from "next/link";
import Header from "@/app/components/Header"

export default function Post() {
  const {posts} = useFetch("https://jsonplaceholder.typicode.com/invalid-posts");

  if(posts && posts.length === 0) return (
        <div>
           <Header />
           <p>Failed to load posts</p>
        </div>
)

  
  return (
    <div>
        <div>
           <Link href="/error-fetching-posts">Observe the Fetch Error</Link>
        </div>
    </div>
  );
}
