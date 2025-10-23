import { axiosPublic } from "../api/API";
import useAuth from "./useAuth";

const useLogout = () => {
  const { setAuth } = useAuth();

    const logout = async () => {
        setAuth({});
        try {
            const response = await axiosPublic.post('/user/auth/logout', {}, { withCredentials: true });
        } catch (error) {
            console.error("Logout failed: ", error);
        }
    };
    return logout;
}
export default useLogout;