export interface RegisterPayload {
  email: string;
  name: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}
export interface LoginPayload {
  email: string;
  password: string;
}
export interface LoginResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}
export interface LogoutResponse {
  message: string;
}

export interface UserDetailResponse {
  user: UserDetailEntry;
}
export interface UserDetailEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  theme: string;
  is_active: boolean;
}

export interface UserEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  theme: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserListResponse {
  users: UserEntry[];
}
