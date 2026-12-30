"use client";

import { useEffect, useState } from "react";
import { getCountryCallingCode } from "react-phone-number-input/input";
import { cities } from "@/lib/data/states";
import { useOtpVerification } from "@/hooks/useOtpVerification";
import { LEAD_BASE, SUBMIT_ERROR, saveLead } from "@/lib/api/leads";
import { FormLoadingOverlay, StateOptions } from "@/components/forms/FormFields";

const fieldClass = "bg-[#F4F4F4] border-b-2 border-[#FF607E]";

/**
 * Webinar registration form. Everything that changes between webinars comes
 * from the webinar config (src/lib/data/webinars.js):
 *   form = { campaign, thankYouPath, slots: [{ value, label }] }
 */
export default function WebinarForm({ form: { campaign, thankYouPath, slots } }) {
  const otp = useOtpVerification({
    smsMessage: "Hello, ##OTP## is your One Time Password(OTP) forTulas This OTP is valid till 3mins Tulas.",
    announceVerified: false,
    text: { notSent: "OTP not sent.", wrongOtp: "Wrong OTP" },
  });
  const [form, setForm] = useState({ FirstName: "", Email: "", State: "", City: "" });
  // Kept outside the lead object: the CRM expects them as Textb9 / Field8.
  const [childAge, setChildAge] = useState("");
  const [webinarSlot, setWebinarSlot] = useState("");
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    document.body.style.overflow = otp.isOtpSent ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [otp.isOtpSent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp.verified) return alert("Please Verify your Mobile Number");
    otp.setLoading(true);
    try {
      await saveLead({
        ...LEAD_BASE,
        ...form,
        MobileNumber: otp.mobileNumber,
        LeadSource: 161,
        LeadChannel: 26,
        LeadCampaign: campaign,
        Textb9: childAge,
        Field8: webinarSlot,
      });
      window.location.href = thankYouPath;
    } catch {
      otp.setLoading(false);
      alert(SUBMIT_ERROR);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="w-full h-fit px-4 md:px-6 py-6 flex flex-col justify-center items-center"
        style={{ fontFamily: "TT Chocolates", fontWeight: "500" }}
      >
        <h3 className="font-[TTChocolatesBold] mb-2 text-center border-b border-[#B90124] text-[clamp(10px,7vw,55px)] md:text-[clamp(10px,1.8vw,55px)] text-[#1C1C1C]">
          Webinar <span className="text-[#B90124]">Registration</span>
        </h3>

        <input
          type="text"
          required
          placeholder="Parent Name*"
          value={form.FirstName}
          onChange={(e) => update("FirstName", e.target.value)}
          className={`py-2 px-4 ${fieldClass} w-full`}
        />

        <input
          type="email"
          required
          placeholder="Parent Email Address*"
          value={form.Email}
          onChange={(e) => update("Email", e.target.value)}
          className={`py-2 px-4 ${fieldClass} w-full mt-2`}
        />

        {/* Phone + OTP */}
        <div className="w-full flex gap-2 mt-2">
          <select
            value={otp.countryCode}
            disabled={otp.verified}
            onChange={(e) => otp.setCountryCode(e.target.value)}
            className={`w-14 h-[42px] text-center ${fieldClass}`}
          >
            <option value="91">+{getCountryCallingCode("IN")}</option>
          </select>

          <input
            type="tel"
            maxLength={10}
            required
            disabled={otp.verified}
            placeholder="Parent Mobile Number*"
            value={otp.phoneNumber}
            onChange={(e) => otp.setPhoneNumber(e.target.value)}
            className={`py-2 w-full ${fieldClass}`}
          />

          <button
            type="button"
            onClick={otp.sendOtp}
            disabled={otp.verified}
            className="min-w-[120px] bg-[#C75A5A] text-white rounded-full"
          >
            {otp.verified ? "Verified" : "Send OTP"}
          </button>
        </div>

        {!otp.verified && otp.isOtpSent && (
          <div className="w-full flex gap-2 mt-2">
            <input
              type="text"
              value={otp.otp}
              onChange={(e) => otp.setOtp(e.target.value)}
              placeholder="Enter OTP"
              className={`py-2 w-full ${fieldClass}`}
            />
            <button type="button" onClick={otp.verifyOtp} className="min-w-[120px] bg-black text-white">
              Verify OTP
            </button>
          </div>
        )}

        <select
          required
          value={form.State}
          onChange={(e) => setForm((prev) => ({ ...prev, State: Number(e.target.value), City: "" }))}
          className={`w-full h-10 px-4 ${fieldClass} mt-3`}
        >
          <StateOptions placeholder="Select State*" />
        </select>

        <select
          required
          value={form.City}
          onChange={(e) => update("City", e.target.value)}
          className={`w-full h-10 px-4 ${fieldClass} mt-2`}
        >
          <option value="">Select City*</option>
          {form.State &&
            cities[form.State]?.map((ct) => (
              <option key={ct.id} value={ct.name}>
                {ct.name}
              </option>
            ))}
        </select>

        <input
          type="number"
          required
          placeholder="Child Age*"
          value={childAge}
          onChange={(e) => setChildAge(e.target.value)}
          className={`py-2 px-4 ${fieldClass} w-full mt-2`}
        />

        <select
          required
          value={webinarSlot}
          onChange={(e) => setWebinarSlot(e.target.value)}
          className={`w-full h-10 px-4 ${fieldClass} mt-2`}
        >
          <option value="">Select Webinar Slots*</option>
          {slots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-3 mt-3">
          <input id="webinar-consent" type="checkbox" required />
          <label htmlFor="webinar-consent" className="text-[13px] text-[#4B4B4B]">
            I agree to receive information regarding my submitted applications by signing up on Tulas International
            School, Dehradun.
          </label>
        </div>

        <button type="submit" className="w-full bg-[#B90124] text-xl text-white py-2 font-semibold mt-4 shadow-lg">
          Submit
        </button>
      </form>

      {otp.loading && <FormLoadingOverlay />}
    </>
  );
}
