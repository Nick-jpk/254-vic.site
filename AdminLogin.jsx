import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "emailjs-com";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // 🔐 Only your Gmail is allowed
  const ADMIN_EMAIL = "nickheavens52@gmail.com";

  const handleSendOtp = () => {
    if (email !== ADMIN_EMAIL) {
      alert("This email is not authorized!");
      return;
    }

    // Generate OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setStep(2);

    // Send OTP via EmailJS
    const templateParams = {
      to_email: ADMIN_EMAIL,
      otp: code,
    };

    emailjs
      .send(
        "YOUR_SERVICE_ID",   // replace with EmailJS service ID
        "YOUR_TEMPLATE_ID",  // replace with EmailJS template ID
        templateParams,
        "YOUR_PUBLIC_KEY"    // replace with EmailJS public key
      )
      .then(
        () => {
          alert("Verification code sent to your email!");
        },
        (error) => {
          console.error("EmailJS error:", error);
          alert("Failed to send code. Check EmailJS setup.");
        }
      );
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      navigate("/admin/dashboard");
    } else {
      alert("Invalid code, try again");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Admin Login
        </h2>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mb-4 p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleSendOtp}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Send Verification Code
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter verification code"
              className="w-full mb-4 p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={handleVerifyOtp}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Verify Code
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
