import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import useRefreshToken from "../hooks/useRefreshToken.js";
import useAuth from "../hooks/useAuth";

//persist login component to persist login state across page refreshes
const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const refresh = useRefreshToken();
    const { auth,persist } = useAuth();
    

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
        //if there is no access token, verify refresh token
        //if there is an access token, no need to verify refresh token  
        !auth?.accessToken ? verifyRefreshToken() : setIsLoading(false);
    }, [])


    useEffect(() => {
        console.log("isLoading: ", isLoading);
        console.log(`auth: ${JSON.stringify(auth.accessToken)}`)
    }, [isLoading])
    return (
        //outlet is a placeholder for child routes
        //if persist is false, render child routes
        //if persist is true, wait until loading is false, then render child routes
        <>
            {!persist ? <Outlet /> :
            !isLoading ? <Outlet /> : <p>Loading...</p>}
        </>
    )
}
export default PersistLogin;
