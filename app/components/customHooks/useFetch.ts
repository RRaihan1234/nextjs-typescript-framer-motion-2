
/* export default async function useFetch(url : string) {
       
        const result = await fetch(url);
    
        if (!result.ok) {
            throw new Error("Failed to load posts");
        }
    
        return result.json();
} */

"use client";
import { useState, useEffect} from 'react';
import type { User } from '@/models/models';
import type { Post } from '@/models/models';

export default function useFetch(url : string) {
    const [posts, setPosts] = useState<Post[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    
    useEffect(() => {
       if(url.includes("/users")){
        const fetchUsers = async () => {
            const res = await fetch(url);
            const data = await res.json();
            setUsers(data);
        }
 
        fetchUsers();
       }

       if(url.includes("/posts")){
        const fetchPosts = async () => {
                const res = await fetch(url);
                const data = await res.json();
                setPosts(data);
            
        }
 
        fetchPosts();
       }
    }, [url])
    
    return {
        posts,
        users
    }
}


    

