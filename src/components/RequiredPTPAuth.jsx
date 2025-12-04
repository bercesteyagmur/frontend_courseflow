import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { verifyTokenForResetPassword } from "../api/userAuthService";
import { useSearchParams } from "react-router-dom";

//PTP = public token password
//for reseting password not logged in.
export const RequiredPTPAuth = () => {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const tokenP = searchParams.get("token");

  useEffect(() => {
    const verifyToken = async () => {
      try {
        setLoading(true);
        const response = await verifyTokenForResetPassword(tokenP);
        setData(response);
      } catch (error) {
        console.log(error);
        setData({ status: 401 }); // Set error status
      } finally {
        setLoading(false);
      }
    };

    if (tokenP) {
      verifyToken();
    } else {
      setLoading(false);
      setData({ status: 401 });
    }
    
  }, [tokenP]);

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    );
  }

  if (data != null && data.status === 200) {
    return <Outlet token={tokenP} />;
  } else {
    return (
      <div>
        NOT AUTHORIZED
      </div>
    );
  }
};

