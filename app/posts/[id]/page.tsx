'use client'
import useFetch from "@/app/components/customHooks/useFetch";
import PostCard from "@/app/components/PostCard";
import { useParams } from "next/navigation";
import Header from "@/app/components/Header"

export default function SinglePostDetails() {
  const { posts } = useFetch('https://jsonplaceholder.typicode.com/posts');
  const { id } = useParams();

  if(posts && posts.length === 0) return <p>Loading Post...</p>

  
  const selectedPost = posts.filter((post)=>{
      return post.id.toString() === id;
  })


  return (
       <div className="">
           <Header />
           <PostCard 
              userId={selectedPost[0].userId}
              id={selectedPost[0].id}
              body={selectedPost[0].body}
              title={selectedPost[0].title}
            />
      </div>
   
  );
}