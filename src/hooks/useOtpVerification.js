"use client";

import { useState } from "react";
import { otpApi } from "@/lib/api/leads";

const DEFAULT_TEXT = {
  sendError: "Error while Sending Otp",
  wrongOtp: "Wrong Otp Entered",
  notSent: "OTP not sent. Please click on Send OTP button to send your OTP",
};

/**
 * Phone number + OTP verification state shared by every lead form.
 *
 * @param {object} options
 * @param {string} options.smsMessage      SMS template sent with the OTP (must match the registered template)
 * @param {boolean} [options.announceVerified=true] alert the API message after a successful verification
 * @param {object} [options.text]          override alert texts (sendError, wrongOtp, notSent)
 */
export function useOtpVerification({ smsMessage, announceVerified = true, text } = {}) {
  const t = { ...DEFAULT_TEXT, ...text };
  const [countryCode, setCountryCode] = useState("91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const mobileNumber = `${countryCode}${phoneNumber}`;
  const canSendOtp = !verified && /^\d{6,15}$/.test(mobileNumber);

  const sendOtp = async () => {
    setLoading(true);
    try {
      await otpApi.send(mobileNumber, smsMessage);
      setIsOtpSent(true);
    } catch {
      alert(t.sendError);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!isOtpSent) return alert(t.notSent);
    setLoading(true);
    try {
      const response = await otpApi.verify(mobileNumber, otp);
      setVerified(true);
      setIsOtpSent(false);
      if (announceVerified) alert(response.data.message);
    } catch {
      alert(t.wrongOtp);
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setLoading(true);
    try {
      const response = await otpApi.resend(mobileNumber);
      alert("OTP sent successfully!");
      alert(response.data.message);
    } catch (error) {
      alert(error.response ? error.response.data.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return {
    countryCode,
    setCountryCode,
    phoneNumber,
    setPhoneNumber,
    mobileNumber,
    otp,
    setOtp,
    isOtpSent,
    verified,
    canSendOtp,
    loading,
    setLoading,
    sendOtp,
    verifyOtp,
    resendOtp,
  };
}
