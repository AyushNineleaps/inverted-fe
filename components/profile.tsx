"use client";

import ConfirmationDialog from "@/components/dialogs/confirmation-dialog";
import ThemeToggle from "@/components/theme-toggle";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api-client";
import { getUserDetail, putUserActivation } from "@/services/user.service";
import { UserDetailEntry, UserDetailResponse } from "@/types/auth";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface userId {
  id?: string;
}
const Profile = ({ id }: userId) => {
  const { user, loading } = useAuth();

  const [currUser, setCurrUser] = useState<UserDetailResponse>();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  useEffect(() => {
    const fetchUserDetail = async (id: string) => {
      const userData = await getUserDetail(id);
      setCurrUser(userData as UserDetailResponse);
    };
    if (id) {
      console.log("FETCH USER DETAILS");
      try {
        fetchUserDetail(id);
      } catch (error) {
        const err = error as ApiError;
        toast.error(err.message);
      }
    } else {
      console.log("SHOW PROFILE");
      if (user && !loading) {
        setCurrUser(user);
      }
    }
  }, [id, user, loading]);
  const deactivateAccount = async () => {
    if (user) {
      try {
        let payload: { activation_status: boolean } = {
          activation_status: false,
        };
        if (currUser) {
          const data = await putUserActivation(currUser.user.id, payload);
          console.log(data);
        }
      } catch (error) {
        const err = error as ApiError;
        toast.error(err.message);
      }
    }
  };
  if (currUser) {
    return (
      <div className="mx-auto max-w-4xl p-8">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight">{!id?'My ':''}Profile {id?":"+currUser.user.name:''}</h1>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-medium">Personal Details</h2>
            {!id && <ThemeToggle themeProp={currUser.user.theme ?? "light"} />}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{currUser.user.name}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{currUser.user.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Theme</p>
              <p className="font-medium capitalize">{currUser.user.theme}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium capitalize">{currUser.user.role}</p>
            </div>
          </div>
          <div className="flex justify-end">
            <ConfirmationDialog
              trigger={
                <button className="cursor-pointer rounded-lg border border-red-500 px-4 py-2 text-sm font-medium text-red-500 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-95">
                  Deactivate Account
                </button>
              }
              title="Deactivate Account?"
              description="Are you sure?"
              confirmText="Deactivate"
              cancelText="Cancel"
              onConfirm={deactivateAccount}
            />
          </div>
        </div>
      </div>
    );
  }
  return <>Loading...</>;
};

export default Profile;
