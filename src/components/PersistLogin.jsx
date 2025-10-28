import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import useRefreshToken from "../hooks/useRefreshToken.js";
import useAuth from "../hooks/useAuth";


const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const refresh = useRefreshToken();
    const { auth } = useAuth();
    

    useEffect(() => {
        const verifyRefreshToken = async () => {
            try {
                await refresh();
            }
            catch (err) {
                console.error(err);
            }
            finally {
                setIsLoading(false);
            }
        }
        
        // Always try to refresh if no access token
        // If refresh token exists (in cookie), user stays logged in
        // If no refresh token, will fail and user must login
        !auth?.accessToken ? verifyRefreshToken() : setIsLoading(false);
    }, [])


    useEffect(() => {
    }, [isLoading])
    return (
        <>
            {!isLoading ? <Outlet /> : <p>Loading...</p>}
        </>
    )
}
export default PersistLogin;
