'use client';
import { useState } from "react";
import useFetch from "@/app/components/customHooks/useFetch";
import Modal from "@/app/components/Modal";
import type {User} from "@/models/models";
import Header from "@/app/components/Header"



export default function User() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
   
  const {users} = useFetch("https://jsonplaceholder.typicode.com/users");
     
  return (
    <div>
        <Header />
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium">Name</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium">Email</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium">Company</th>
                    </tr>
                </thead>
                {
                    users?.map((user, index) => {
                        return (
                            <tbody className="divide-y divide-gray-200" key={index}>
                                <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedUser(user)}>
                                    <td className="px-4 py-2">{user.name}</td>
                                    <td className="px-4 py-2">{user.email}</td>
                                    <td className="px-4 py-2">{user.company.name}</td>
                                </tr>
                            </tbody>
                        )
                    })
                }
            </table>
         </div>

        {/*  <AnimatePresence> */}
                {selectedUser && <Modal setSelectedUser={setSelectedUser} selectedUser={selectedUser}/>}
      {/* </AnimatePresence> */}
    </div>
  );
}
