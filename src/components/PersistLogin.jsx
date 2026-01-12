import { Outlet } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import useRefreshToken from "../hooks/useRefreshToken.js";
import useAuth from "../hooks/useAuth";
import { setAccessToken } from "../api/API";


const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const refresh = useRefreshToken();
    const { auth } = useAuth();
    const hasChecked = useRef(false);


    useEffect(() => {
        // Sync access token to module-level variable whenever auth changes
        if (auth?.accessToken) {
            setAccessToken(auth.accessToken);
        }
    }, [auth?.accessToken]);

    useEffect(() => {
        // Only run once on mount to restore session
        if (hasChecked.current) {
            return;
        }
        hasChecked.current = true;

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
        if (!auth?.accessToken) {
            verifyRefreshToken();
        } else {
            setIsLoading(false);
        }
    }, [auth?.accessToken, refresh])

    return (
        <>
            {!isLoading ? <Outlet /> : <p>Loading...</p>}
        </>
    )
}
export default PersistLogin;
