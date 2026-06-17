"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api-client";
import { toast } from "sonner";
import { getAllUser, putUserActivation } from "@/services/user.service";
import { UserEntry } from "@/types/auth";
const Users = () => {
  const { user, loading } = useAuth();

  const [users, setUsers] = useState<UserEntry[]>([]);


  const toggleUserStatus = async(selectedUser: UserEntry) => {
    console.log("toggled");
    try{
      let payload:{activation_status:boolean}={
        activation_status:!selectedUser.is_active
      }
      console.log(payload,user);
      
      const data = await putUserActivation(selectedUser.id,payload);
      setUsers((prev: UserEntry[])=>{
        const data= prev.map((userEn:UserEntry)=>({...userEn,is_active:userEn.id===selectedUser.id?!userEn.is_active:userEn.is_active}))
        console.log(data);
        
        return data;
      })
    }
    catch(error){
      const err= error as ApiError;
      toast.error(err.message);
    }
    // setUsers([...users]);
  };
  useEffect(() => {
    if (user && !loading) {
      console.log(user);

      getAllUserHandler();
    }
  }, [user, loading]);

  const getAllUserHandler = async () => {
    try {
      const data = await getAllUser();
      console.log(data);
      setUsers(data.users);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };
  if (user && !loading) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium">Email</th>
                <th className="px-4 py-3 text-left font-medium">Role</th>
                <th className="px-4 py-3 text-left font-medium">Theme</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Created</th>
              </tr>
            </thead>

            <tbody>
              {users.map((userData) => (
                <tr
                  key={userData.id}
                  className="border-b border-border transition-colors hover:bg-muted/30"
                >
                  <td className="px-4 py-3 font-medium text-primary"><Link href={userData.id === user.user.id?'/landing':`/dashboard/users/${userData.id}`}>{userData.name}</Link></td>

                  <td className="px-4 py-3 text-muted-foreground">
                    {userData.email}
                  </td>

                  <td className="px-4 py-3 capitalize">{userData.role}</td>

                  <td className="px-4 py-3 capitalize">{userData.theme}</td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        disabled={userData.id === user.user.id}
                        onClick={() => toggleUserStatus(userData)}
                        className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors duration-200 ${
                          userData.is_active
                            ? "bg-green-500"
                            : "bg-muted border border-border"
                        } ${userData.id === user.user.id ? "opacity-40 cursor-not-allowed" : ""}`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-200 ${
                            userData.is_active
                              ? "translate-x-5"
                              : "translate-x-0"
                          }`}
                        />
                      </button>

                      <span className="text-sm">
                        {userData.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(userData.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  return <>Loading...</>;
};

export default Users;
