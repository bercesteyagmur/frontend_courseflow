// types/authTypes.ts

export interface Auth {
  accessToken?: string;
  roles?: string[];
  role?: string;
  email?: string;
  isVerified?: boolean;
}

export interface AuthContextType {
  auth: Auth;
  setAuth: (auth: Auth | ((prev: Auth) => Auth)) => void;
  persist: boolean;
  setPersist: (persist: boolean | ((prev: boolean) => boolean)) => void;
}
