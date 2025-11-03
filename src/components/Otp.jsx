import { OtpInput } from "reactjs-otp-input";
import { useState, useEffect } from "react";
import { resendOtp } from "../api/userAuthService";
import { verifyOtp } from "../api/userAuthService.js";
import useAuth from "../hooks/useAuth.js";
import useRefreshToken from "../hooks/useRefreshToken.js";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const Otp = () => {
  const [otp, setOtp] = useState("");
  const { auth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);
  const [lastResendTime, setLastResendTime] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0);
  const navigate = useNavigate();
  const refresh = useRefreshToken();

  // Check localStorage on mount for persisted timer
  useEffect(() => {
    const storedTime = localStorage.getItem("otpResendTime");
    if (storedTime) {
      const parsedTime = parseInt(storedTime, 10);
      const timeElapsed = Date.now() - parsedTime;
      const twoMinutes = 120000; // 2 minutes in milliseconds

      if (timeElapsed < twoMinutes) {
        setLastResendTime(parsedTime);
        setRemainingTime(Math.ceil((twoMinutes - timeElapsed) / 1000));
      } else {
        localStorage.removeItem("otpResendTime");
      }
    }
  }, []);

  // Update remaining time every second
  useEffect(() => {
    if (lastResendTime === 0) return;

    const interval = setInterval(() => {
      const timeElapsed = Date.now() - lastResendTime;
      const twoMinutes = 120000; // 2 minutes in milliseconds
      const remaining = Math.ceil((twoMinutes - timeElapsed) / 1000);

      if (remaining <= 0) {
        setRemainingTime(0);
        setLastResendTime(0);
        localStorage.removeItem("otpResendTime");
        clearInterval(interval);
      } else {
        setRemainingTime(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastResendTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };
    
  const handleResendOtp = () => {
    if (remainingTime > 0) {
      toast.error(`Please wait ${formatTime(remainingTime)} before requesting a new OTP.`);
      return;
    }

    setLoadingResend(true);
    resendOtp(auth.email)
      .then(() => {
        console.log("OTP resent successfully");
        const currentTime = Date.now();
        setLastResendTime(currentTime);
        setRemainingTime(300); // 5 minutes in seconds
        localStorage.setItem("otpResendTime", currentTime.toString());
        setLoadingResend(false);
        toast.success("OTP sent successfully!");
      })
      .catch((error) => {
        console.error("Error resending OTP:", error);
        setLoadingResend(false);
        toast.error("Failed to resend OTP. Please try again.");
      });
  };

  const handleVerifyOtp = async () => {
    try {
      setLoading(true);
      await verifyOtp(auth.email, otp);
      // Refresh the token to get updated isVerified status
      await refresh();
      toast.success("OTP verified successfully! You can now log in.");
      navigate("/profile");
    } catch (error) {
      toast.error("Invalid OTP. Please try again.");
      console.error("Error verifying OTP:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center min-vh-100"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          maxWidth: "500px",
          width: "90%",
          borderRadius: "20px",
          padding: "3rem 2rem",
        }}
      >
        <div className="text-center mb-4">
          <div className="mb-3" style={{ fontSize: "3rem" }}>
            🔐
          </div>
          <h2 className="fw-bold mb-3" style={{ color: "#333" }}>
            Verify OTP
          </h2>
          <p className="text-muted mb-4" style={{ fontSize: "0.95rem" }}>
            We've sent a 6-digit code to your email address.
            <br />
            Please enter it below to verify your account.
          </p>
        </div>

        <div className="mb-4">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            separator={
              <span style={{ margin: "0 0.3rem", color: "#ddd" }}>•</span>
            }
            isInputNum={true}
            shouldAutoFocus={true}
            inputStyle={{
              width: "3rem",
              height: "3.5rem",
              margin: "0 0.25rem",
              fontSize: "1.5rem",
              fontWeight: "600",
              borderRadius: "12px",
              border: "2px solid #e0e0e0",
              backgroundColor: "#f8f9fa",
              color: "#333",
              transition: "all 0.3s ease",
              outline: "none",
            }}
            focusStyle={{
              border: "2px solid #667eea",
              backgroundColor: "#fff",
              boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
            }}
          />
        </div>

        {loading ? (
          <div className="d-flex justify-content-center my-3">
            <ClipLoader color="#667eea" loading={loading} size={40} />
          </div>
        ) : (
          <button
            className="btn btn-primary w-100 py-3 fw-bold"
            onClick={handleVerifyOtp}
            style={{
              borderRadius: "12px",
              fontSize: "1rem",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              border: "none",
              transition: "transform 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.transform = "translateY(-2px)")}
            onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
          >
            Verify Code
          </button>
        )}

        <div className="text-center mt-4">
          <p className="text-muted mb-2" style={{ fontSize: "0.9rem" }}>
            Didn't receive the code?
          </p>
          <button
            className="btn btn-link p-0"
            onClick={handleResendOtp}
            disabled={remainingTime > 0 || loadingResend}
            style={{
              color: remainingTime > 0 ? "#999" : "#667eea",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "0.95rem",
              cursor: remainingTime > 0 ? "not-allowed" : "pointer",
            }}
          >
            {loadingResend
              ? "Resending..."
              : remainingTime > 0
              ? `Resend OTP in ${formatTime(remainingTime)}`
              : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
};
