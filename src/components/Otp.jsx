import { OtpInput } from "reactjs-otp-input";
import { useState } from "react";
import { resendOtp } from "../api/userAuthService";
import useAuth from "../hooks/useAuth.js";

export const Otp = () => {
  const [otp, setOtp] = useState("");
    const { auth } = useAuth();


    const handleResendOtp = () => {
        resendOtp(auth.email)
        .then(() => {
            console.log("OTP resent successfully");
        })
        .catch((error) => {
            console.error("Error resending OTP:", error);
        });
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

        <button
          className="btn btn-primary w-100 py-3 fw-bold"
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

        <div className="text-center mt-4">
          <p className="text-muted mb-2" style={{ fontSize: "0.9rem" }}>
            Didn't receive the code?
          </p>
          <button
            className="btn btn-link p-0"
            onClick={handleResendOtp}
            style={{
              color: "#667eea",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "0.95rem",
            }}
          >
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
};
