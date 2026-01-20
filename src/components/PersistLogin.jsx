import { Outlet } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import useRefreshToken from "../hooks/useRefreshToken.js";
import useAuth from "../hooks/useAuth";
import { setAccessToken } from "../api/API";


const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const refresh = useRefreshToken();
    const { auth, persist } = useAuth();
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
                console.error("Refresh token failed:", err);
            }
            finally {
                setIsLoading(false);
            }
        }

        // Only try to refresh if persist is true OR if we already have a token
        if (!auth?.accessToken && persist) {
            verifyRefreshToken();
        } else if (!auth?.accessToken && !persist) {
            // No token and no persist - just stop loading
            setIsLoading(false);
        } else {
            // Already have a token
            setIsLoading(false);
        }
    }, []);  // Empty dependency array - only run on mount

    return (
        <>
            {!isLoading ? <Outlet /> : <p>Loading...</p>}
        </>
    )
}
export default PersistLogin;
