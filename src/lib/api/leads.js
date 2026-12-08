import axios from "axios";
import { LEAD_API } from "@/lib/config";

// SECURITY: both keys below ship to the browser, so anyone can reuse them.
// Move these calls behind server routes (src/app/api/...) that read the keys
// from environment variables, then rotate both keys.
const OTP_AUTH_KEY = "428845Ai6NJKsbqd66c98932P1";
export const LEAD_BASE = { AuthToken: "tisd_24-08-2024", Source: "tisd" };

export const otpApi = {
  send: (mobileNumber, message) =>
    axios.post(`${LEAD_API.otpBaseUrl}/send-otp`, { mobileNumber, message, authkey: OTP_AUTH_KEY }),
  verify: (mobileNumber, otp) =>
    axios.post(`${LEAD_API.otpBaseUrl}/verify-otp`, { mobileNumber, otp, authkey: OTP_AUTH_KEY }),
  resend: (mobileNumber) =>
    axios.post(`${LEAD_API.otpBaseUrl}/retry-otp`, { mobileNumber, authkey: OTP_AUTH_KEY }),
};

/** Sends a lead to the ExtraaEdge CRM. */
export const saveLead = (payload) => axios.post(LEAD_API.saveRequestUrl, payload);

/**
 * Lead source / campaign fields. Visitors who arrived with UTM params are
 * tagged as ads leads, everyone else as organic.
 *   campaign: "Enquire Now" -> "Enquire Now Ads" / "Enquire Now Organic"
 */
export function utmLeadFields(utmParams, { organicSource, campaign }) {
  const params = new URLSearchParams(window.location.search);
  const fromAds = Boolean(utmParams);
  return {
    LeadChannel: fromAds ? 26 : 20,
    LeadSource: fromAds ? params.get("utm_source") || 132 : organicSource,
    LeadCampaign: fromAds ? params.get("utm_campaign") || `${campaign} Ads` : `${campaign} Organic`,
    Field5: fromAds ? params.get("utm_term") || "No Term Found" : "Organic Lead Search Term not available",
    Field6: fromAds
      ? params.get("search_query") || "No search Query Available"
      : "Organic Lead Search Query not available",
  };
}

export const SUBMIT_ERROR = "Something went wrong while submitting the form. Please try again.";
