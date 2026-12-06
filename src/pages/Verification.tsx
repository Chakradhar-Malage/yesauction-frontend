import { useState } from "react";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { sendMobileOtp, verifyMobileOtp } from "../api/verificationApis";
import { CheckCircle2, Smartphone, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Verification() {
  const { user, loading: userLoading } = useCurrentUser();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await sendMobileOtp(mobile);
      setStep("otp");
      setMessage("OTP sent successfully! Check your phone.");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await verifyMobileOtp(mobile, otp);

      setMessage("Mobile number verified successfully!");
      setTimeout(() => {
        if (user?.username) {
          navigate(`/users/${user.username}`, { replace: true });
        } else {
          navigate("/", { replace: true });
        }
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  if (userLoading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  const isMobileVerified = user?.mobileNumberVerified;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold">Account Verification</h1>
          <p className="text-gray-500 mt-2">
            Verify your mobile number to unlock full features
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Status Card */}
          <div className="mb-8 p-4 rounded-xl border flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-blue-600" />
            <div className="flex-1">
              <p className="font-medium">Mobile Number</p>
              <p className="text-sm text-gray-500">
                {isMobileVerified ? "Verified" : "Not verified"}
              </p>
            </div>
            {isMobileVerified ? (
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            ) : (
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                Pending
              </span>
            )}
          </div>

          {!isMobileVerified && (
            <>
              {message && (
                <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm">
                  {message}
                </div>
              )}
              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {step === "input" ? (
                <form onSubmit={handleSendOtp} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="9876543210"
                      required
                      className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Send OTP"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="6-digit OTP"
                      maxLength={6}
                      required
                      className="w-full border rounded-lg px-4 py-2.5 text-center text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60"
                  >
                    {loading ? "Verifying..." : "Verify OTP"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("input")}
                    className="w-full text-sm text-gray-500 hover:text-blue-600"
                  >
                    Change number
                  </button>
                </form>
              )}
            </>
          )}

          {isMobileVerified && (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-lg font-medium text-green-700">
                Your mobile number is verified!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
