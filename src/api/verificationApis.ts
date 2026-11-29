import axiosClient from "./axiosClient";

export const sendMobileOtp = async (mobileNumber: string) => {
  const res = await axiosClient.post("/verification/mobile/send-otp", { mobileNumber });
  return res.data;
};

export const verifyMobileOtp = async (mobileNumber: string, otp: string) => {
  const res = await axiosClient.post("/verification/mobile/verify", { mobileNumber, otp });
  return res.data;
};