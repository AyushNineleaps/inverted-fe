import { apiGet, apiPut } from "@/lib/api-client"
import { UserDetailResponse, UserListResponse } from "@/types/auth";

export const putUserActivation=(id:string,payload:{activation_status:boolean})=>{
    return apiPut<UserDetailResponse>('/activation-status/'+id,payload);
}

export const getAllUser=()=>{
    return apiGet<UserListResponse>('all-users');
}
export const getUserDetail=(id:string)=>{
  return apiGet<UserDetailResponse>('/user-detail/'+id)
}