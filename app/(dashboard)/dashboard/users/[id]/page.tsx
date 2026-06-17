import Profile from "@/components/profile";
import React from "react";

const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <Profile id={id}></Profile>;
};

export default UserDetails;
